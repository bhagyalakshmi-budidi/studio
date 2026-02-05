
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
  ArrowRight,
  MessageSquare,
  Users as UsersIcon,
  FolderKanban,
  ListChecks,
  CalendarClock,
  Bell,
  UserPlus,
  MessageSquarePlus,
} from "lucide-react";
import { StatusIndicator } from "@/components/shared/StatusIndicator";
import type { Problem, PilotProject, RecentActivity } from "@/lib/types";

const quickStats = [
  {
    title: "Total Projects",
    value: "5",
    icon: <FolderKanban className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Teams Joined",
    value: "3",
    icon: <UsersIcon className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Active Tasks",
    value: "8",
    icon: <ListChecks className="h-6 w-6 text-muted-foreground" />,
  },
  {
    title: "Upcoming Deadlines",
    value: "2",
    icon: <CalendarClock className="h-6 w-6 text-muted-foreground" />,
  },
];

const activityIcon: Record<RecentActivity["type"], React.ReactNode> = {
  comment: <MessageSquarePlus className="h-4 w-4" />,
  join: <UserPlus className="h-4 w-4" />,
  status: <Bell className="h-4 w-4" />,
};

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
          <Card key={stat.title}>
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

    