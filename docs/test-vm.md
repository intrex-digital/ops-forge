# Windows Test VM

> Every test marked `+V` in `TEST_PLAN.md` changes or inspects Windows. It runs
> only in this disposable VM, never on the workstation that runs OpsForge.

## Why a dedicated VM

OpsForge can delete files and users, change services, network settings and USB
policy, and write auditing data. Tests for those tools must be able to fail
without damaging a real machine. The VM also lets us prove that a change is
reversible by restoring a known snapshot.

The procedure below is the required baseline. No VM has been provisioned for
the repository yet; do that before the first `+V` test and record its details
here.

## VM requirements

- A Windows 10 or Windows 11 VM, managed by Hyper-V, VMware Workstation or
  VirtualBox. Use a clean Windows installation with only the test tools needed.
- 4 virtual CPUs, 8 GB RAM and at least 60 GB of free disk space. Keep enough
  headroom for a deliberately near-full disk test.
- A local test administrator account with a test-only password. Do not join a
  domain, sign in with a real work account or add production credentials.
- No shared folders, mapped host drives, passthrough disks or host integration
  features during tests that handle canary secrets.
- An isolated network, such as a host-only or NAT switch. For network scanning
  and remote tests, add a second test VM on that same isolated network. Do not
  bridge the destructive-test VM to a production network.
- A USB storage device for USB Guard tests, or an agreed virtual equivalent.
  Record which one is used.
- The OpsForge installer/portable build under test and a clean Windows ISO for
  recovery. Store no production secrets or signing keys in the VM.

## Clean baseline

1. Install and fully update Windows, then install the test tools from
   `TEST_PLAN.md`.
2. Create the test users, groups, services, junction/symlink fixtures and the
   other seed data required by `TEST_PLAN.md`. Keep the seed script in the test
   environment so the baseline can be rebuilt.
3. Capture the normal desktop state, create a restore point if one is needed
   for a test, and shut the VM down cleanly.
4. Take a snapshot named `opsforge-clean-YYYYMMDD` (for example
   `opsforge-clean-20261215`). Keep it powered off.
5. Test that the snapshot restores and boots. Record the baseline date, Windows
   build, VM host and snapshot name in the run log below.

Create a new clean snapshot only after a deliberate baseline change, such as a
Windows update or a new seed-script version. Never create the clean snapshot
while a destructive test has left unknown state behind.

## Before each test run

1. Confirm you are working in the VM, not on the workstation.
2. Restore `opsforge-clean-YYYYMMDD` and start the VM.
3. For a task that needs a pre-test point (for example, testing restore
   points), take a named snapshot such as `TASK-069-before`.
4. Use only the test accounts and test data. Type the canary secret from
   `TEST_PLAN.md` into secret fields, then search the VM's logs, audit data,
   process command lines and storage for it afterwards.
5. Record the task, snapshot and start time in the run log.
6. Run the test or tool. Do not copy test output containing secrets out of the
   VM.

## Revert procedure

Hyper-V example, with the VM named `OpsForge-Test-Win11`:

```powershell
$vm = 'OpsForge-Test-Win11'
Stop-VM -Name $vm -TurnOff
Restore-VMSnapshot -VMName $vm -Name 'opsforge-clean-20261215' -Confirm:$false
Start-VM -Name $vm
```

For VMware Workstation, open **Snapshot Manager**, select
`opsforge-clean-YYYYMMDD`, and choose **Restore**. For VirtualBox, use
**Machine → Snapshot → Restore** and choose the clean snapshot.

After restoring:

1. Confirm the VM boots and the test accounts and fixtures are back to the
   baseline.
2. Delete per-test snapshots such as `TASK-069-before` after recording the
   result. Keep the clean snapshot.
3. If a test cannot be reverted because it changed the VM's virtual hardware
   or its network, rebuild the VM from the clean Windows ISO and repeat the
   baseline steps.
4. Confirm that no test process, service account, scheduled task or test-only
   user remains after the restore.

## Never do

- Never run a `+V` test against the host workstation, a real client PC or a
  production network.
- Never attach a host disk or shared folder to a test that deletes files or
  changes user accounts.
- Never disable the VM's snapshot protection to fit more data on the disk.
- Never record real passwords, licence keys or production hostnames in this
  file, the test log or the VM.

## Run log

Add one row per test session. Keep the canary-secret value in the test
environment, not here.

| Date | Task | Clean snapshot | Per-test snapshot | Result | Reverted |
|---|---|---|---|---|---|
| | | | | | |

## Provisioning record

Fill this in when the VM exists:

- VM name:
- Hypervisor and version:
- Windows edition and build:
- Snapshot name:
- Isolated network and second VM:
- USB test device or virtual equivalent:
- Seed-script location and version:
- Owner:
