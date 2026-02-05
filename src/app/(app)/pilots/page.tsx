'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { pilotProjects, users } from "@/lib/mock-data";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Users as UsersIcon, Info } from "lucide-react";
import { StatusIndicator } from "@/components/shared/StatusIndicator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { CreatePilotProjectForm } from './CreatePilotProjectForm';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export default function PilotProjectsPage() {
    const [open, setOpen] = useState(false);

    return (
        <TooltipProvider>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Pilot Projects</h1>
                            <p className="text-muted-foreground">Real-world ideas in motion. Track their progress from concept to reality.</p>
                        </div>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Info className="h-4 w-4 text-muted-foreground cursor-pointer" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="max-w-xs">
                                    Pilot Projects are problems that have been taken up by a team to be developed into a full-fledged solution, tracking its progress through various stages.
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Start a Pilot Project
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <DialogHeader>
                                <DialogTitle>Start a New Pilot Project</DialogTitle>
                                <DialogDescription>
                                    Share an idea you want to build and find collaborators.
                                </DialogDescription>
                            </DialogHeader>
                            <CreatePilotProjectForm setOpen={setOpen} />
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {pilotProjects.map((project, index) => {
                        const author = users.find(u => u.id === project.authorId);
                        
                        return (
                            <Card key={project.id} className="overflow-hidden flex flex-col">
                            <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <CardTitle>{project.title}</CardTitle>
                                        <StatusIndicator status={project.status} />
                                    </div>
                                    <div className="flex items-center gap-2 pt-1">
                                        <Avatar className="h-6 w-6">
                                            <AvatarImage src={author?.avatarUrl}/>
                                            <AvatarFallback>{author?.name[0]}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm text-muted-foreground">
                                            Led by {author?.name}
                                        </span>
                                    </div>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{project.description}</p>
                                <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <Badge key={tag} variant="secondary">{tag}</Badge>
                                        ))}
                                    </div>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                                <div className="flex items-center gap-2">
                                    <UsersIcon className="h-4 w-4 text-muted-foreground"/>
                                    <div className="flex -space-x-2">
                                        {project.team.slice(0, 3).map(member => {
                                            const user = users.find(u => u.id === member.userId);
                                            return <Avatar key={user?.id} className="h-7 w-7 border-2 border-muted/50">
                                                <AvatarImage src={user?.avatarUrl} />
                                                <AvatarFallback>{user?.name[0]}</AvatarFallback>
                                            </Avatar>
                                        })}
                                    </div>
                                    {project.team.length > 3 && <span className="text-xs text-muted-foreground ml-2">+{project.team.length - 3} more</span>}
                                    {project.team.length === 0 && <span className="text-xs text-muted-foreground">No team members yet.</span>}
                                </div>
                                    <Button variant="secondary" asChild>
                                        <Link href={`/problems/${project.id}`}>View Progress</Link>
                                    </Button>
                            </CardFooter>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </TooltipProvider>
    );
}
