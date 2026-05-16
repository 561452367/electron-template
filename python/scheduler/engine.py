from typing import Any

from ortools.sat.python import cp_model


def _job_count(payload: dict[str, Any]) -> int:
    schedule_ids = payload.get("scheduleIds")
    if isinstance(schedule_ids, list) and schedule_ids:
        return len(schedule_ids)
    num_jobs = payload.get("numJobs", 3)
    if not isinstance(num_jobs, int) or num_jobs < 1:
        return 3
    return min(num_jobs, 50)


def _solve_sequential_schedule(num_jobs: int) -> tuple[str, list[dict[str, Any]]]:
    """
    Minimal CP-SAT demo: place unit-duration jobs on a timeline with no overlap.
    Replace this with your real constraints and objectives later.
    """
    horizon = num_jobs

    model = cp_model.CpModel()
    starts: list = []
    ends: list = []
    intervals = []

    for j in range(num_jobs):
        start = model.NewIntVar(0, horizon - 1, f"start_{j}")
        duration = 1
        end = model.NewIntVar(1, horizon, f"end_{j}")
        interval = model.NewIntervalVar(start, duration, end, f"interval_{j}")
        starts.append(start)
        ends.append(end)
        intervals.append(interval)

    model.AddNoOverlap(intervals)

    solver = cp_model.CpSolver()
    status = solver.Solve(model)

    if status == cp_model.OPTIMAL:
        status_name = "optimal"
    elif status == cp_model.FEASIBLE:
        status_name = "feasible"
    else:
        return "infeasible", []

    assignments = [
        {"jobIndex": j, "start": solver.Value(starts[j]), "end": solver.Value(ends[j])}
        for j in range(num_jobs)
    ]
    return status_name, assignments


def run_scheduler(payload: dict[str, Any]) -> dict[str, Any]:
    schedule_ids = payload.get("scheduleIds")
    if schedule_ids is not None and not isinstance(schedule_ids, list):
        return {
            "status": "error",
            "message": "scheduleIds must be an array",
            "input": payload,
            "assignments": [],
        }

    num_jobs = _job_count(payload)
    solver_status, slots = _solve_sequential_schedule(num_jobs)

    if solver_status == "infeasible":
        return {
            "status": "error",
            "message": "CP-SAT could not find a feasible schedule",
            "solver": "ortools-cp-sat",
            "input": payload,
            "assignments": [],
        }

    ids = (
        schedule_ids
        if isinstance(schedule_ids, list) and schedule_ids
        else list(range(1, num_jobs + 1))
    )

    assignments = [
        {
            "scheduleId": ids[i] if i < len(ids) else i + 1,
            "start": slots[i]["start"],
            "end": slots[i]["end"],
        }
        for i in range(len(slots))
    ]

    return {
        "status": "ok",
        "message": f"CP-SAT demo scheduled {num_jobs} job(s) with no overlap",
        "solver": "ortools-cp-sat",
        "solverStatus": solver_status,
        "input": payload,
        "assignments": assignments,
    }
