import { randomUUID } from 'node:crypto';
import { createDbTestApp, DbTestApp, expectError, registerUser, resetDatabase, Session } from './support/db-app';

/** PMT-07 no. 7: pengguna lain tidak bisa membaca atau mengubah data milik pengguna utama. */
describe('akses silang (DB asli)', () => {
  let t: DbTestApp;
  let owner: Session;
  let other: Session;
  let txId: string;
  let groupId: string;
  let billId: string;
  let shareId: string;
  let taskId: string;
  let scheduleId: string;

  beforeAll(async () => {
    t = await createDbTestApp();
    await resetDatabase(t.prisma);
    owner = await registerUser(t, 'Pemilik');
    other = await registerUser(t, 'Penyusup');
    const friend = await registerUser(t, 'Teman');

    txId = (await t.http.post('/v1/wallet/transactions').set(owner.auth).send({ type: 'expense', amount: 15_000, category: 'food', date: '2026-11-24' }).expect(201)).body.id;
    await t.http.put('/v1/wallet/budgets/2026-11').set(owner.auth).send({ amount: 1_000_000 }).expect(200);

    const g = await t.http.post('/v1/groups').set(owner.auth).send({ name: 'Kos Pribadi' }).expect(201);
    groupId = g.body.id;
    await t.http.post('/v1/groups/join').set(friend.auth).send({ inviteCode: g.body.inviteCode }).expect(200);
    const bill = await t.http.post(`/v1/groups/${groupId}/bills`).set(owner.auth).send({ title: 'Air', totalAmount: 20_000, splitMethod: 'equal' }).expect(201);
    billId = bill.body.id;
    shareId = bill.body.shares.find((s: { user: { userId: string } }) => s.user.userId === friend.userId).id;

    scheduleId = (await t.http.post('/v1/study/schedules').set(owner.auth).send({ courseName: 'Rahasia', dayOfWeek: 2, startTime: '08:00', endTime: '09:00' }).expect(201)).body.id;
    taskId = (await t.http.post('/v1/study/tasks').set(owner.auth).send({ title: 'Tugas rahasia', deadline: '2026-11-30T01:00:00Z' }).expect(201)).body.id;
  });

  afterAll(async () => {
    await t.close();
  });

  it('transaksi orang lain: GET/PATCH/DELETE -> 404 NOT_FOUND, daftar tidak bocor', async () => {
    expectError((await t.http.get(`/v1/wallet/transactions/${txId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.patch(`/v1/wallet/transactions/${txId}`).set(other.auth).send({ amount: 1 }).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.delete(`/v1/wallet/transactions/${txId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    const list = await t.http.get('/v1/wallet/transactions?month=2026-11').set(other.auth).expect(200);
    expect(list.body.items).toEqual([]);
    const summary = await t.http.get('/v1/wallet/months/2026-11/summary').set(other.auth).expect(200);
    expect(summary.body.totalExpense).toBe(0);
    expectError((await t.http.get('/v1/wallet/budgets/2026-11').set(other.auth).expect(404)).body, 'BUDGET_NOT_FOUND');
  });

  it('grup orang lain: detail, saldo, tagihan -> 403 NOT_GROUP_MEMBER; tagihan & bagian tidak bisa disentuh', async () => {
    expectError((await t.http.get(`/v1/groups/${groupId}`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError((await t.http.get(`/v1/groups/${groupId}/balances`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError((await t.http.get(`/v1/groups/${groupId}/bills`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError(
      (await t.http.post(`/v1/groups/${groupId}/bills`).set(other.auth).send({ title: 'Nyusup', totalAmount: 10_000, splitMethod: 'equal' }).expect(403)).body,
      'NOT_GROUP_MEMBER',
    );
    expectError((await t.http.get(`/v1/bills/${billId}`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError((await t.http.delete(`/v1/bills/${billId}`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError((await t.http.post(`/v1/bills/${billId}/shares/${shareId}/confirm`).set(other.auth).expect(403)).body, 'NOT_GROUP_MEMBER');
    expectError((await t.http.get(`/v1/groups/${randomUUID()}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    const mine = await t.http.get('/v1/groups').set(other.auth).expect(200);
    expect(mine.body.items).toEqual([]);
  });

  it('jadwal dan tugas orang lain -> 404 NOT_FOUND; jadwal orang lain sebagai scheduleId -> 422 SCHEDULE_NOT_FOUND', async () => {
    expectError((await t.http.get(`/v1/study/schedules/${scheduleId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.patch(`/v1/study/schedules/${scheduleId}`).set(other.auth).send({ room: 'X' }).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.delete(`/v1/study/schedules/${scheduleId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.get(`/v1/study/tasks/${taskId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.patch(`/v1/study/tasks/${taskId}`).set(other.auth).send({ status: 'selesai' }).expect(404)).body, 'NOT_FOUND');
    expectError((await t.http.delete(`/v1/study/tasks/${taskId}`).set(other.auth).expect(404)).body, 'NOT_FOUND');
    expectError(
      (await t.http.post('/v1/study/tasks').set(other.auth).send({ title: 'Pinjam jadwal', scheduleId, deadline: '2026-11-30T01:00:00Z' }).expect(422)).body,
      'SCHEDULE_NOT_FOUND',
    );
  });

  it('data pemilik tidak berubah di DB setelah semua percobaan', async () => {
    const tx = await t.prisma.transaction.findUniqueOrThrow({ where: { id: txId } });
    expect(tx.amount).toBe(15_000);
    const bill = await t.prisma.bill.findUniqueOrThrow({ where: { id: billId }, include: { shares: true } });
    expect(bill.status).toBe('open');
    expect(bill.shares.find((s) => s.id === shareId)?.status).toBe('belum_bayar');
    const task = await t.prisma.studyTask.findUniqueOrThrow({ where: { id: taskId } });
    expect(task.status).toBe('belum');
    expect(await t.prisma.classSchedule.count({ where: { id: scheduleId } })).toBe(1);
    const tokens = await t.http.get('/v1/home/today').set(owner.auth).expect(200);
    expect(tokens.body.upcomingTasks.map((x: { id: string }) => x.id)).toEqual([taskId]);
  });
});
