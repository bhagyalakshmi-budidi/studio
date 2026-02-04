'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { problems, users } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, PlusCircle, Users as UsersIcon } from "lucide-react";
import Link from "next/link";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { CreateProblemForm } from './CreateProblemForm';

function ProblemCard({ problem }: { problem: typeof problems[0] }) {
    const author = users.find(u => u.id === problem.authorId);
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="space-y-1">
                        <CardTitle className="text-lg">
                            <Link href={`/problems/${problem.id}`} className="hover:underline">{problem.title}</Link>
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Avatar className="h-6 w-6">
                                <AvatarImage src={author?.avatarUrl} />
                                <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span>{author?.name}</span>
                            <span>&middot;</span>
                            <span>{author?.branch}</span>
                        </div>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground line-clamp-2">{problem.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {problem.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <MessageSquare className="h-4 w-4" />
                        <span>{problem.discussion.length} Comments</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <UsersIcon className="h-4 w-4" />
                        <span>{problem.interested.length} Interested</span>
                    </div>
                </div>
                 <Link href={`/problems/${problem.id}`} className="text-primary font-semibold hover:underline">
                    View
                </Link>
            </CardFooter>
        </Card>
    );
}


export default function ProblemsPage() {
    const [open, setOpen] = useState(false);

    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Problem Statements</h1>
                    <p className="text-muted-foreground">Find interesting challenges to solve or post your own.</p>
                </div>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Post New Problem
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[625px]">
                        <DialogHeader>
                            <DialogTitle>Post a New Problem</DialogTitle>
                            <DialogDescription>
                                Share a challenge you're facing and collaborate with others to find a solution.
                            </DialogDescription>
                        </DialogHeader>
                        <CreateProblemForm setOpen={setOpen} />
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {problems.map(problem => (
                    <ProblemCard key={problem.id} problem={problem} />
                ))}
            </div>
        </div>
    );
}
