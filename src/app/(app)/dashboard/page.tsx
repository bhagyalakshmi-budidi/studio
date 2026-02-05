import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { currentUser, problems, hackathons, pilotProjects, users } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Users as UsersIcon } from "lucide-react";
import { StatusIndicator } from "@/components/shared/StatusIndicator";
import type { Problem, PilotProject } from "@/lib/types";

export default function DashboardPage() {
    const userProblems = problems.filter(p => p.authorId === currentUser.id);
    const userTeams = [...new Set([...problems, ...pilotProjects])].filter(p => p.team.some(m => m.userId === currentUser.id));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {currentUser.name}!</h1>
        <p className="text-muted-foreground">EngiCollab helps you connect with students from other disciplines to build amazing things.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Posted Problems</CardTitle>
            <CardDescription>Problems you have initiated.</CardDescription>
          </CardHeader>
          <CardContent>
            {userProblems.length > 0 ? (
                <ul className="space-y-4">
                    {userProblems.map(problem => (
                        <li key={problem.id} className="flex items-center justify-between">
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <Link href={`/problems/${problem.id}`} className="font-semibold hover:underline">{problem.title}</Link>
                                    {problem.status && (
                                        <Badge variant={
                                            problem.status === 'In Progress' ? 'secondary' :
                                            problem.status === 'Recruiting Members' ? 'accent' :
                                            'outline'
                                        }>{problem.status}</Badge>
                                    )}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <div className="flex items-center gap-1"><MessageSquare className="h-3 w-3"/> {problem.discussion.length} comments</div>
                                    <div className="flex items-center gap-1"><UsersIcon className="h-3 w-3"/> {problem.interested.length} interested</div>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href={`/problems/${problem.id}`}><ArrowRight className="h-4 w-4" /></Link>
                            </Button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-muted-foreground">You haven&apos;t posted any problems yet.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>My Teams</CardTitle>
            <CardDescription>Projects you are collaborating on.</CardDescription>
          </CardHeader>
          <CardContent>
             {userTeams.length > 0 ? (
                <ul className="space-y-4">
                    {userTeams.map(project => (
                        <li key={project.id}>
                             <div className="flex justify-between items-start gap-2">
                                <Link href={`/problems/${project.id}`} className="font-semibold hover:underline flex-1">{project.title}</Link>
                                {(project as PilotProject).status && ['Idea', 'Prototype', 'Completed'].includes((project as PilotProject).status) ?
                                    <StatusIndicator status={(project as PilotProject).status} />
                                    : (project as Problem).status && <Badge variant={
                                        (project as Problem).status === 'In Progress' ? 'secondary' :
                                        (project as Problem).status === 'Recruiting Members' ? 'accent' :
                                        'outline'
                                    }>{(project as Problem).status}</Badge>
                                }
                            </div>
                             <div className="flex items-center space-x-2 mt-2">
                                {project.team.map(member => {
                                    const user = users.find(u => u.id === member.userId);
                                    return (
                                        <Avatar key={user?.id} className="h-8 w-8 border-2 border-background">
                                            <AvatarImage src={user?.avatarUrl} alt={user?.name} />
                                            <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    )
                                })}
                             </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="text-sm text-muted-foreground">You haven&apos;t joined any teams yet.</p>
            )}
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Active Hackathons</CardTitle>
                <CardDescription>Ongoing competitions to showcase your skills.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2">
                {hackathons.map(hack => (
                     <Card key={hack.id} className="hover:bg-muted/50 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-lg">{hack.title}</CardTitle>
                            <CardDescription>{hack.theme}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">{hack.description}</p>
                            <div className="flex justify-between items-center text-sm">
                                <Badge variant="secondary">{hack.duration}</Badge>
                                <Link href={`/hackathons/${hack.id}`} className="font-semibold text-primary hover:underline">View Details <ArrowRight className="inline h-4 w-4"/></Link>
                            </div>
                        </CardContent>
                     </Card>
                ))}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
