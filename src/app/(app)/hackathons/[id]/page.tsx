"use client"

import { useState, use } from 'react';
import { notFound } from 'next/navigation';
import { hackathons, users } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Calendar, Users as UsersIcon, Trophy, Scale, CheckCircle, Rocket } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Link from 'next/link';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { RegisterTeamForm } from './RegisterTeamForm';


export default function HackathonDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [open, setOpen] = useState(false);
    const hackathon = hackathons.find(h => h.id === id);

    if (!hackathon) {
        notFound();
    }

    const imageId = hackathon.id === 'hack1' ? 'hackathon1' : 'hackathon2';
    const image = PlaceHolderImages.find(img => img.id === imageId);

    return (
        <div className="space-y-8">
            <Card className="overflow-hidden">
                {image && (
                    <div className="aspect-[21/9] relative">
                        <Image 
                            src={image.imageUrl} 
                            alt={hackathon.title} 
                            fill 
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                         <div className="absolute bottom-0 left-0 p-6">
                            <h1 className="text-4xl font-bold tracking-tight text-white">{hackathon.title}</h1>
                            <p className="text-lg text-white/90 mt-1">{hackathon.theme}</p>
                        </div>
                    </div>
                )}
            </Card>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <Card>
                        <CardHeader>
                            <CardTitle>Description</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-foreground/80 whitespace-pre-wrap">{hackathon.description}</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><Scale className="h-5 w-5"/> Rules & Guidelines</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-3">
                                {hackathon.rules.map((rule, index) => (
                                    <li key={index} className="flex items-start gap-3">
                                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 shrink-0" />
                                        <span>{rule}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2"><UsersIcon className="h-5 w-5"/> Registered Teams</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {hackathon.teams.length > 0 ? (
                                <div className="space-y-4">
                                    {hackathon.teams.map((team, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 rounded-md bg-muted">
                                            <div>
                                                <p className="font-semibold">{team.name}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    {team.members.map(memberId => {
                                                        const user = users.find(u => u.id === memberId);
                                                        return (
                                                            <Avatar key={user?.id} className="h-7 w-7 border-2 border-background">
                                                                <AvatarImage src={user?.avatarUrl} alt={user?.name} />
                                                                <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
                                                            </Avatar>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                            {team.submissionUrl && (
                                                <Button variant="outline" asChild>
                                                    <Link href={team.submissionUrl}>View Submission</Link>
                                                </Button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-muted-foreground text-center py-4">No teams have registered for this hackathon yet. Be the first to build!</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card>
                        <CardContent className="p-6 space-y-4">
                             <div className="flex items-center gap-3">
                                <Calendar className="h-5 w-5 text-muted-foreground"/>
                                <div>
                                    <p className="text-sm text-muted-foreground">Duration</p>
                                    <p className="font-semibold">{hackathon.duration}</p>
                                </div>
                            </div>
                            {hackathon.prize && (
                                <div className="flex items-center gap-3">
                                    <Trophy className="h-5 w-5 text-muted-foreground"/>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Prize</p>
                                        <p className="font-semibold">{hackathon.prize}</p>
                                    </div>
                                </div>
                            )}
                             <div className="flex items-center gap-3">
                                <UsersIcon className="h-5 w-5 text-muted-foreground"/>
                                <div>
                                    <p className="text-sm text-muted-foreground">Max Team Size</p>
                                    <p className="font-semibold">{hackathon.maxTeamSize} members</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button size="lg" className="w-full">
                                <Rocket className="mr-2 h-5 w-5" />
                                Register Your Team
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Register for {hackathon.title}</DialogTitle>
                                <DialogDescription>
                                    Create your team to start competing. Good luck!
                                </DialogDescription>
                            </DialogHeader>
                            <RegisterTeamForm setOpen={setOpen} />
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
        </div>
    )
}