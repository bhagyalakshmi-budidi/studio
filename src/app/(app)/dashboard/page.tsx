
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  currentUser,
  problems,
  hackathons,
  pilotProjects,
  users,
  recentActivities,
} from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  ArrowRight,
  MessageSquare,
  Users as UsersIcon,
  FolderKanban,
  ListChecks,
  CalendarClock,
  Bell,
  UserPlus,
  MessageSquarePlus,
  Circle,
  CheckCircle,
} from "lucide-react";
import { StatusIndicator } from "@/components/shared/StatusIndicator";
import type { Problem, PilotProject, RecentActivity } from "@/lib/types";

const quickStats = [
  {
    title: "Total Projects",
    value: "5",
    description: "Projects you've posted or are a member of.",
    icon: <FolderKanban className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Teams Joined",
    value: "3",
    description: "Teams you are currently collaborating with.",
    icon: <UsersIcon className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Active Tasks",
    value: "8",
    description: "Tasks assigned to you across all projects.",
    icon: <ListChecks className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Upcoming Deadlines",
    value: "2",
    description: "Deadlines for your projects.",
    icon: <CalendarClock className="h-6 w-6 text-muted-foreground" />,
  },
];

const activityIcon: Record<RecentActivity["type"], React.ReactNode> = {
  comment: <MessageSquarePlus className="h-4 w-4" />,
  join: <UserPlus className="h-4 w-4" />,
  status: <Bell className="h-4 w-4" />,
};

const mockActiveTasks = [
    { id: 'task1', title: 'Implement login page UI', project: 'Campus Navigation App', status: 'In Progress' },
    { id: 'task2', title: 'Setup database schema for users', project: 'Campus Navigation App', status: 'Todo' },
    { id: 'task3', title: 'Test BLE beacon integration', project: 'Campus Navigation App', status: 'In Progress' },
    { id: 'task4', title: 'Design the hardware casing', project: 'IoT-based Smart Waste Management', status: 'Completed' },
    { id: 'task5', title: 'Develop sensor data endpoint', project: 'IoT-based Smart Waste Management', status: 'In Progress' },
    { id: 'task6', title: 'Optimize collection route algorithm', project: 'IoT-based Smart Waste Management', status: 'Todo' },
    { id: 'task7', title: 'Initial UI mockups', project: 'Gamified Learning Platform', status: 'Completed' },
    { id: 'task8', title: 'Write problem statement for frontend', project: 'Gamified Learning Platform', status: 'In Progress' },
];

const mockUpcomingDeadlines = [
    { id: 'deadline1', title: 'Prototype submission', project: 'Campus Navigation App', due: 'in 3 days' },
    { id: 'deadline2', title: 'Internal design review', project: 'IoT-based Smart Waste Management', due: 'in 1 week' },
];

export default function DashboardPage() {
  const userProblems = problems.filter((p) => p.authorId === currentUser.id);

  // Combine pilot projects and problems to find all teams the user is in, ensuring no duplicates.
  const allProjects = [...problems, ...pilotProjects];
  const uniqueProjects = allProjects.filter(
    (project, index, self) => self.findIndex((p) => p.id === project.id) === index
  );
  const userTeams = uniqueProjects.filter((p) =>
    p.team.some((m) => m.userId === currentUser.id)
  );

  const renderDialogContent = (statTitle: string) => {
    switch (statTitle) {
      case "Total Projects":
        return (
          <div className="mt-4 space-y-6 max-h-[60vh] overflow-y-auto pr-2">
            <div>
              <h3 className="font-semibold mb-2">My Posted Problems ({userProblems.length})</h3>
              <div className="space-y-3">
                {userProblems.map(project => (
                  <div key={project.id} className="flex items-center justify-between p-3 rounded-md bg-muted">
                    <Link href={`/problems/${project.id}`} className="font-semibold hover:underline flex-1 truncate">
                      {project.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
             <div>
              <h3 className="font-semibold mb-2">My Teams ({userTeams.length})</h3>
              <div className="space-y-3">
                {userTeams.map(project => (
                  <div key={project.id} className="flex items-center justify-between p-3 rounded-md bg-muted">
                    <Link href={`/problems/${project.id}`} className="font-semibold hover:underline flex-1 truncate">
                      {project.title}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case "Teams Joined":
        return (
          <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {userTeams.map(project => (
              <div key={project.id} className="flex items-center justify-between p-3 rounded-md bg-muted">
                <Link href={`/problems/${project.id}`} className="font-semibold hover:underline flex-1 truncate">
                  {project.title}
                </Link>
                 {(project as PilotProject).status && ["Idea", "Prototype", "Completed", "In Progress"].includes((project as PilotProject).status) ? (
                  <StatusIndicator status={(project as PilotProject).status} />
                ) : (
                  <Badge variant={ (project as Problem).status === "In Progress" ? "secondary" : (project as Problem).status === "Recruiting Members" ? "accent" : "outline" }>
                    {(project as Problem).status}
                  </Badge>
                )}
              </div>
            ))}
          </div>
        );
      case "Active Tasks":
        return (
          <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {mockActiveTasks.map(task => (
              <div key={task.id} className="p-3 rounded-md bg-muted">
                <div className="flex items-center justify-between">
                    <p className="font-semibold">{task.title}</p>
                    <Badge variant={task.status === 'Completed' ? 'secondary' : task.status === 'In Progress' ? 'accent' : 'outline'}>
                        {task.status === 'Completed' ? <CheckCircle className="h-3 w-3 mr-1" /> : task.status === 'In Progress' ? <Circle className="h-3 w-3 mr-1 animate-pulse" /> : <Circle className="h-3 w-3 mr-1" />}
                        {task.status}
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{task.project}</p>
              </div>
            ))}
          </div>
        );
      case "Upcoming Deadlines":
         return (
          <div className="mt-4 space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {mockUpcomingDeadlines.map(deadline => (
              <div key={deadline.id} className="flex items-center justify-between p-3 rounded-md bg-muted">
                <div>
                  <p className="font-semibold">{deadline.title}</p>
                  <p className="text-sm text-muted-foreground">{deadline.project}</p>
                </div>
                <Badge variant="destructive">{deadline.due}</Badge>
              </div>
            ))}
          </div>
        );
      default:
        return <p className="text-muted-foreground">Detailed information is not available for this metric.</p>;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {currentUser.name}!
        </h1>
        <p className="text-muted-foreground">
          EngiCollab helps you connect with students from other disciplines to
          build amazing things.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => (
            <Dialog key={stat.title}>
                <DialogTrigger asChild>
                    <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {stat.title}
                        </CardTitle>
                        {stat.icon}
                        </CardHeader>
                        <CardContent>
                        <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                </DialogTrigger>
                 <DialogContent className="sm:max-w-[625px]">
                    <DialogHeader>
                        <DialogTitle>{stat.title}</DialogTitle>
                        <DialogDescription>{stat.description}</DialogDescription>
                    </DialogHeader>
                    {renderDialogContent(stat.title)}
                </DialogContent>
            </Dialog>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
             <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle>My Teams</CardTitle>
                        <CardDescription>Projects you are collaborating on.</CardDescription>
                    </div>
                    <Button asChild variant="link" size="sm" className="-my-2 -mr-2">
                        <Link href="/pilots">View All</Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
              {userTeams.length > 0 ? (
                <ul className="space-y-4">
                  {userTeams.map((project) => (
                    <li key={project.id}>
                      <div className="flex justify-between items-start gap-2">
                        <Link
                          href={`/problems/${project.id}`}
                          className="font-semibold hover:underline flex-1"
                        >
                          {project.title}
                        </Link>
                        {(project as PilotProject).status &&
                        ["Idea", "Prototype", "Completed", "In Progress"].includes(
                          (project as PilotProject).status
                        ) ? (
                          <StatusIndicator
                            status={(project as PilotProject).status}
                          />
                        ) : (
                          (project as Problem).status && (
                            <Badge
                              variant={
                                (project as Problem).status === "In Progress"
                                  ? "secondary"
                                  : (project as Problem).status ===
                                    "Recruiting Members"
                                  ? "accent"
                                  : "outline"
                              }
                            >
                              {(project as Problem).status}
                            </Badge>
                          )
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        {project.team.map((member) => {
                          const user = users.find(
                            (u) => u.id === member.userId
                          );
                          return (
                            <Avatar
                              key={user?.id}
                              className="h-8 w-8 border-2 border-background"
                            >
                              <AvatarImage
                                src={user?.avatarUrl}
                                alt={user?.name}
                              />
                              <AvatarFallback>
                                {user?.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                          );
                        })}
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                 <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <p className="text-sm text-muted-foreground">You haven&apos;t joined any teams yet.</p>
                    <Button asChild>
                        <Link href="/problems">Explore Problems</Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div>
                        <CardTitle>My Posted Problems</CardTitle>
                        <CardDescription>Problems you have initiated.</CardDescription>
                    </div>
                    <Button asChild variant="link" size="sm" className="-my-2 -mr-2">
                        <Link href="/problems">View All</Link>
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
              {userProblems.length > 0 ? (
                <ul className="space-y-4">
                  {userProblems.map((problem) => (
                    <li
                      key={problem.id}
                      className="flex items-center justify-between"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/problems/${problem.id}`}
                            className="font-semibold hover:underline"
                          >
                            {problem.title}
                          </Link>
                          {problem.status && (
                            <Badge
                              variant={
                                problem.status === "In Progress"
                                  ? "secondary"
                                  : problem.status ===
                                    "Recruiting Members"
                                  ? "accent"
                                  : "outline"
                              }
                            >
                              {problem.status}
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3" />{" "}
                            {problem.discussion.length} comments
                          </div>
                          <div className="flex items-center gap-1">
                            <UsersIcon className="h-3 w-3" />{" "}
                            {problem.interested.length} interested
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/problems/${problem.id}`}>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                 <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <p className="text-sm text-muted-foreground">You haven&apos;t posted any problems yet.</p>
                    <Button asChild>
                        <Link href="/problems">Post a Problem</Link>
                    </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle>Activity Feed</CardTitle>
                    <CardDescription>Recent activity across your projects.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-5">
                        {recentActivities.map(activity => (
                             <li key={activity.id} className="flex items-start gap-4">
                                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground shrink-0">
                                    {activityIcon[activity.type]}
                                </div>
                                <div>
                                    <p className="text-sm leading-snug">{activity.description}</p>
                                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Hackathons</CardTitle>
          <CardDescription>
            Ongoing competitions to showcase your skills.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          {hackathons.map((hack) => (
            <Card
              key={hack.id}
              className="hover:bg-muted/50 transition-colors"
            >
              <CardHeader>
                <CardTitle className="text-lg">{hack.title}</CardTitle>
                <CardDescription>{hack.theme}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  {hack.description}
                </p>
                <div className="flex justify-between items-center text-sm">
                  <Badge variant="secondary">{hack.duration}</Badge>
                  <Link
                    href={`/hackathons/${hack.id}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    View Details <ArrowRight className="inline h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
