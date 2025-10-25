<script lang="ts">
    import Activity from "./Activity.svelte";
    import type { ISchedule, IActivity } from "../models/Activity.model";
    import { DateTime, Interval } from "luxon";

    import content from "../../public/assets/content.json"; // Assuming data.json is in the same directory

    const { activities }: ISchedule = content;

    const days = activities
        .sort(
            (a, b) =>
                new Date(a.data + a.hora_inicio).getTime() -
                new Date(b.data + b.hora_inicio).getTime(),
        )
        .reduce((days, activity) => {
            const day = days.get(activity.data);
            if (day !== undefined) {
                day.push(activity);
            } else {
                days.set(activity.data, [activity]);
            }
            return days;
        }, new Map<string, IActivity[]>());

    const positions = activities
        .sort(
            (a, b) =>
                new Date(a.data + a.hora_inicio).getTime() -
                new Date(b.data + b.hora_inicio).getTime(),
        )
        .reduce((positions, activity, _index, arr) => {
            const start = DateTime.fromISO(activity.hora_inicio);
            const end = DateTime.fromISO(activity.hora_termino);
            const duration = Interval.fromDateTimes(start, end);
            positions.set(activity.sysid_atividade, {
                start: start.diff(DateTime.fromISO(arr.at(0)?.hora_inicio!), ['minutes']).minutes,
                duration: duration.length("minutes"),
            });
            return positions;
        }, new Map<IActivity["sysid_atividade"], { start: number; duration: number }>());
</script>

<div class="days">
    {#each days.entries() as [date, activities]}
        <h2 class="text-xl font-medium">{date.split('/')[0]}/{date.split('/')[1]}</h2>
        <div class="activities">
            {#each activities as activity}
                <Activity
                    pos={positions.get(activity.sysid_atividade)!}
                    {activity}
                ></Activity>
            {/each}
        </div>
    {/each}
</div>

<style>
</style>
