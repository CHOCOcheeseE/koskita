import { randomInt, randomUUID } from 'node:crypto';
import { MemoryBillRepository, MemoryDb, MemoryGroupRepository } from '../../../test/support/in-memory';
import { FixedClock } from '../../common/domain/clock';
import { SplitBillUseCases } from './split-bill.use-cases';

function setup() {
  const db = new MemoryDb();
  const user = (name: string) => {
    const id = randomUUID();
    db.users.set(id, { id, email: `${id}@x.id`, name, campus: null, createdAt: new Date(), passwordHash: 'x' });
    return id;
  };
  const uc = new SplitBillUseCases(new MemoryGroupRepository(db), new MemoryBillRepository(db), (max) => randomInt(max));
  return { db, user, uc };
}

describe('SplitBillUseCases', () => {
  it('lintas grup: utang 10.000 di grup 1 dan piutang 5.000 di grup 2 tidak dinettokan', async () => {
    const { user, uc } = setup();
    const a = user('Ana');
    const b = user('Budi');
    const c = user('Cici');
    const g1 = await uc.createGroup(b, 'Grup Satu');
    await uc.joinGroup(a, g1.inviteCode);
    await uc.createBill(b, g1.id, { title: 'Listrik', totalAmount: 20_000, splitMethod: 'equal' });
    const g2 = await uc.createGroup(a, 'Grup Dua');
    await uc.joinGroup(c, g2.inviteCode.toLowerCase());
    await uc.createBill(a, g2.id, { title: 'Air', totalAmount: 10_000, splitMethod: 'equal' });

    expect(await uc.splitTotals(a)).toEqual({ hasGroups: true, totalIOwe: 10_000, totalOwedToMe: 5_000 });
    const groups = await uc.listMyGroups(a);
    expect(groups.map((g) => g.myNetBalance)).toEqual([5_000, -10_000]);
  });

  it('kode undangan bentrok dicoba ulang', async () => {
    const { user, db } = setup();
    const a = user('Ana');
    const codes = ['AAAAAA', 'AAAAAA', 'BBBBBB'];
    // randomInt dibuat supaya createInviteCode menghasilkan kode berurutan di atas
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const chars = codes.join('').split('');
    const uc = new SplitBillUseCases(new MemoryGroupRepository(db), new MemoryBillRepository(db), () =>
      alphabet.indexOf(chars.shift() ?? 'C'),
    );
    const g1 = await uc.createGroup(a, 'Grup Satu');
    const g2 = await uc.createGroup(a, 'Grup Dua');
    expect(g1.inviteCode).toBe('AAAAAA');
    expect(g2.inviteCode).toBe('BBBBBB');
  });

  it('manual: bagian diurutkan menurut joinedAt dan peserta dobel ditolak 400', async () => {
    const { user, uc } = setup();
    const a = user('Ana');
    const b = user('Budi');
    const g = await uc.createGroup(a, 'Kos');
    await uc.joinGroup(b, g.inviteCode);
    const bill = await uc.createBill(a, g.id, {
      title: 'Wifi',
      totalAmount: 100,
      splitMethod: 'manual',
      shares: [
        { userId: b, amount: 70 },
        { userId: a, amount: 30 },
      ],
    });
    expect(bill.shares.map((s) => [s.userId, s.amount, s.status])).toEqual([
      [a, 30, 'lunas'],
      [b, 70, 'belum_bayar'],
    ]);
    await expect(
      uc.createBill(a, g.id, {
        title: 'Wifi',
        totalAmount: 100,
        splitMethod: 'manual',
        shares: [
          { userId: b, amount: 50 },
          { userId: b, amount: 50 },
        ],
      }),
    ).rejects.toMatchObject({ status: 400, code: 'VALIDATION_FAILED' });
  });

  describe('tenggat (PTG-06)', () => {
    // Kamis 26 November 2026 10:00 WIB.
    function setupWithClock() {
      const base = setup();
      const clock = new FixedClock(new Date('2026-11-26T03:00:00Z'));
      const uc = new SplitBillUseCases(new MemoryGroupRepository(base.db), new MemoryBillRepository(base.db), (max) => randomInt(max), clock);
      return { ...base, uc, clock };
    }

    it('createBill menolak dueDate sebelum hari ini WIB dengan details.dueDate', async () => {
      const { user, uc } = setupWithClock();
      const a = user('Ana');
      const b = user('Budi');
      const g = await uc.createGroup(a, 'Kos');
      await uc.joinGroup(b, g.inviteCode);
      await expect(
        uc.createBill(a, g.id, { title: 'WiFi', totalAmount: 100, splitMethod: 'equal', dueDate: '2026-11-25' }),
      ).rejects.toMatchObject({ status: 400, code: 'VALIDATION_FAILED', details: { dueDate: 'Jatuh tempo tidak boleh sebelum hari ini' } });
      const ok = await uc.createBill(a, g.id, { title: 'WiFi', totalAmount: 100, splitMethod: 'equal', dueDate: '2026-11-26' });
      expect(ok).toMatchObject({ dueDate: '2026-11-26', dueStatus: 'due_soon', daysLeft: 0 });
    });

    it('dueShares: hanya bagian belum_bayar milik saya, maks 3, status dihitung dari jam', async () => {
      const { user, uc, clock } = setupWithClock();
      const a = user('Ana');
      const b = user('Budi');
      const g = await uc.createGroup(a, 'Kos');
      await uc.joinGroup(b, g.inviteCode);
      for (const dueDate of ['2026-12-10', '2026-11-27', '2026-11-30', '2026-11-28']) {
        await uc.createBill(a, g.id, { title: `T ${dueDate}`, totalAmount: 100, splitMethod: 'equal', dueDate });
      }
      expect(await uc.dueShares(a)).toEqual([]);
      const mine = await uc.dueShares(b);
      expect(mine.map((d) => [d.dueDate, d.dueStatus, d.daysLeft])).toEqual([
        ['2026-11-27', 'due_soon', 1],
        ['2026-11-28', 'due_soon', 2],
        ['2026-11-30', 'upcoming', 4],
      ]);
      clock.set(new Date('2026-11-28T03:00:00Z'));
      expect((await uc.dueShares(b))[0]).toMatchObject({ dueStatus: 'overdue', daysLeft: -1 });
    });
  });
});
