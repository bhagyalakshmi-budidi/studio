"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
    title: z.string().min(10, {
      message: "Title must be at least 10 characters.",
    }),
    theme: z.string().min(5, {
        message: "Theme must be at least 5 characters.",
    }),
    description: z.string().min(30, {
      message: "Description must be at least 30 characters.",
    }),
    rules: z.string().min(10, {
      message: "Please enter at least one rule.",
    }),
    duration: z.string().min(1, {
      message: "Please enter a duration.",
    }),
    maxTeamSize: z.coerce.number().min(1, {
      message: "Max team size must be at least 1.",
    }),
    prize: z.string().optional(),
  })

export function CreateHackathonForm({ setOpen }: { setOpen?: (open: boolean) => void }) {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      theme: "",
      description: "",
      rules: "",
      duration: "",
      maxTeamSize: 4,
      prize: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log({
      ...values,
      rules: values.rules.split("\n").map((rule) => rule.trim()),
    })
    toast({
      title: "Hackathon Created!",
      description: "Your hackathon has been successfully created.",
    })
    form.reset()
    setOpen?.(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hackathon Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., GreenTech Innovation Challenge"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="theme"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Theme</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Sustainability and Technology" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe the hackathon in detail. What is the goal? What are the challenges?"
                    className="resize-none"
                    rows={4}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rules"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rules</FormLabel>
                <FormControl>
                   <Textarea
                    placeholder="Enter rules, one per line."
                    className="resize-none"
                    rows={3}
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Enter each rule on a new line.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Duration</FormLabel>
                    <FormControl>
                    <Input placeholder="e.g., 48 Hours" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
             <FormField
                control={form.control}
                name="maxTeamSize"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Max Team Size</FormLabel>
                    <FormControl>
                    <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
                )}
            />
          </div>
           <FormField
            control={form.control}
            name="prize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Prize (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., ₹50,000 cash" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <DialogFooter>
          <Button type="submit">Create Hackathon</Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
