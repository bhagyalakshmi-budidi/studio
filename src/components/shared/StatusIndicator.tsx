import { cn } from "@/lib/utils";
import type { PilotProject } from "@/lib/types";

type Status = PilotProject['status'];

const statusStyles: Record<Status, string> = {
    'Idea': 'bg-blue-500',
    'In Progress': 'bg-yellow-500',
    'Prototype': 'bg-purple-500',
    'Completed': 'bg-green-500',
};

export function StatusIndicator({ status }: { status: Status }) {
    return (
        <div className="flex items-center gap-2">
            <span className={cn("h-2.5 w-2.5 rounded-full", statusStyles[status])} />
            <span className="text-sm font-medium">{status}</span>
        </div>
    );
}
