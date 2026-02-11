'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { problems, users, pilotProjects, currentUser } from "@/lib/mock-data";
import { Code, Send, Users as UsersIcon, Link as LinkIcon, Check } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusIndicator } from "@/components/shared/StatusIndicator";
import type { PilotProject, Problem } from "@/lib/types";
import { useToast } from '@/hooks/use-toast';

const DiscussionThread = ({ problem }: { problem: Problem | PilotProject }) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Discussion</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {problem.discussion.map(comment => {
                        const author = users.find(u => u.id === comment.authorId);
                        return (
                            <div key={comment.id} className="flex items-start gap-4">
                                <Avatar>
                                    <AvatarImage src={author?.avatarUrl} />
                                    <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold">{author?.name}</span>
                                        <span className="text-xs text-muted-foreground">{new Date(comment.createdAt).toLocaleDateString()}</span>
                                    </div>
                                    {comment.isCodeSnippet ? (
                                        <pre className="mt-2 bg-muted p-3 rounded-md text-sm text-foreground overflow-x-auto"><code className="font-code">{comment.content}</code></pre>
                                    ) : (
                                        <p className="text-sm text-muted-foreground mt-1">{comment.content}</p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
                 <div className="mt-6 flex items-start gap-4">
                    <Avatar>
                        <AvatarImage src={users[0]?.avatarUrl} />
                        <AvatarFallback>{users[0]?.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                        <Textarea placeholder="Add to the discussion..."/>
                        <div className="flex justify-end gap-2">
                            <Button variant="ghost" size="icon"><LinkIcon className="h-4 w-4"/></Button>
                            <Button variant="ghost" size="icon"><Code className="h-4 w-4"/></Button>
                            <Button>
                                <Send className="h-4 w-4 mr-2"/>
                                Comment
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

const InterestedUsers = ({ problem }: { problem: Problem | PilotProject }) => {
    return (
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <UsersIcon className="h-5 w-5"/>
                    Interested Members
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <div className="space-y-4">
                    {problem.interested.map(userId => {
                        const user = users.find(u => u.id === userId);
                        if(!user) return null;
                        return (
                            <div key={userId} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={user.avatarUrl} />
                                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{user.name}</p>
                                        <p className="text-sm text-muted-foreground">{user.branch} - {user.year} Year</p>
                                    </div>
                                </div>
                                <Button variant="secondary">Accept</Button>
                            </div>
                        )
                    })}
                    {problem.interested.length === 0 && <p className="text-sm text-muted-foreground">No one has shown interest yet. Be the first!</p>}
                 </div>
            </CardContent>
        </Card>
    )
}

function isPilot(item: Problem | PilotProject): item is PilotProject {
    // A simple way to check if it's a pilot project from our mock data.
    return pilotProjects.some(p => p.id === item.id);
}


export default function ProblemDetailPage({ params: { id } }: { params: { id: string } }) {
    const allItems: (Problem | PilotProject)[] = [...problems, ...pilotProjects];
    const initialProblem = allItems.find(p => p.id === id);
    
    const [problem, setProblem] = useState(initialProblem);
    const { toast } = useToast();

    const [isInterested, setIsInterested] = useState(() => {
        if (!initialProblem) return false;
        return initialProblem.interested.includes(currentUser.id);
    });

    if (!problem) {
        notFound();
    }

    const handleInterestClick = () => {
        if (!isInterested) {
            // This is a simulation. In a real app, this would be a backend call.
            const updatedInterestedList = [...problem.interested, currentUser.id];
            const updatedProblem = { ...problem, interested: updatedInterestedList };
            
            setProblem(updatedProblem);
            setIsInterested(true);
            
            toast({
                title: "Interest Registered!",
                description: "The project owner has been notified. You can see yourself in the 'Interested Members' list.",
            });
        }
    };
    
    const author = users.find(u => u.id === problem.authorId);

    return (
        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Avatar className="h-8 w-8">
                                    <AvatarImage src={author?.avatarUrl} />
                                    <AvatarFallback>{author?.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    Posted by <span className="font-semibold text-foreground">{author?.name}</span>
                                    <span className="mx-2">&middot;</span>
                                    <span>{new Date(problem.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                            {problem.status && (
                                <div className="flex items-center">
                                    {isPilot(problem) ? (
                                        <StatusIndicator status={problem.status as PilotProject['status']} />
                                    ) : (
                                        <Badge variant={
                                            problem.status === 'In Progress' ? 'secondary' :
                                            problem.status === 'Recruiting Members' ? 'accent' :
                                            'outline'
                                        }>{problem.status}</Badge>
                                    )}
                                </div>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight pt-2">{problem.title}</h1>
                        <div className="flex flex-wrap gap-2 pt-2">
                            {problem.tags.map(tag => (
                                <Badge key={tag} variant="outline">{tag}</Badge>
                            ))}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80 whitespace-pre-wrap">{problem.description}</p>
                    </CardContent>
                </Card>
                <DiscussionThread problem={problem} />
            </div>
            <div className="space-y-6">
                <Button size="lg" className="w-full" onClick={handleInterestClick} disabled={isInterested}>
                    {isInterested ? (
                        <>
                            <Check className="mr-2 h-5 w-5" />
                            Interest Registered
                        </>
                    ) : (
                         <>
                            <UsersIcon className="mr-2 h-5 w-5" />
                            I&apos;m Interested / Join Team
                        </>
                    )}
                </Button>
                <InterestedUsers problem={problem} />
            </div>
        </div>
    );
}
