'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { hackathons } from "@/lib/mock-data";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Calendar, PlusCircle, Trophy, Info } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { CreateHackathonForm } from './CreateHackathonForm';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function HackathonsPage() {
    const [open, setOpen] = useState(false);

    return (
        <TooltipProvider>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Mini-Hackathons</h1>
                            <p className="text-muted-foreground">Compete, innovate, and win prizes.</p>
                        </div>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Info className="h-4 w-4 text-muted-foreground cursor-pointer" />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p className="max-w-xs">
                                    Mini-Hackathons are short, focused competitions where you can team up to build a project around a specific theme and win prizes.
                                </p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                    {/* This would be restricted to admins in a real app */}
                    <Dialog open={open} onOpenChange={setOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Create Hackathon
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <DialogHeader>
                                <DialogTitle>Create a New Hackathon</DialogTitle>
                                <DialogDescription>
                                    Set up a new competition for the community to participate in.
                                </DialogDescription>
                            </DialogHeader>
                            <CreateHackathonForm setOpen={setOpen} />
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                    {hackathons.map((hackathon, index) => {
                        const image = PlaceHolderImages.find(img => img.id === `hackathon${index + 1}`);
                        return (
                            <Card key={hackathon.id} className="overflow-hidden">
                            {image && (
                                <div className="aspect-video relative">
                                    <Image 
                                        src={image.imageUrl} 
                                        alt={hackathon.title} 
                                        fill 
                                        className="object-cover"
                                        data-ai-hint={image.imageHint}
                                    />
                                </div>
                            )}
                            <CardHeader>
                                    <CardTitle>{hackathon.title}</CardTitle>
                                    <CardDescription>{hackathon.theme}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground line-clamp-2">{hackathon.description}</p>
                            </CardContent>
                            <CardFooter className="flex justify-between items-center bg-muted/50 p-4">
                                    <div className="flex gap-4 text-sm">
                                        <Badge>
                                            <Calendar className="h-3.5 w-3.5 mr-1.5"/>
                                            {hackathon.duration}
                                        </Badge>
                                        {hackathon.prize && (
                                        <Badge variant="accent" className="bg-accent/20 text-accent-foreground hover:bg-accent/30">
                                            <Trophy className="h-3.5 w-3.5 mr-1.5" />
                                            {hackathon.prize.split(' ')[0]} Prize
                                        </Badge>
                                        )}
                                    </div>
                                    <Button variant="secondary" asChild>
                                        <Link href={`/hackathons/${hackathon.id}`}>View Details</Link>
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
