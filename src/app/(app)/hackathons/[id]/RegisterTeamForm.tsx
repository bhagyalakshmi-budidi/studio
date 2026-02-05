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
import { useToast } from "@/hooks/use-toast"

const formSchema = z.object({
    teamName: z.string().min(3, {
      message: "Team name must be at least 3 characters.",
    }),
  })

export function RegisterTeamForm({ setOpen }: { setOpen?: (open: boolean) => void }) {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      teamName: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you would handle form submission to your backend here.
    console.log(values)
    toast({
      title: "Team Registered!",
      description: `Your team "${values.teamName}" has been successfully registered.`,
    })
    form.reset()
    setOpen?.(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="teamName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Team Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g., The Code Crusaders"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Choose a cool name for your team.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <Button type="submit">Register Team</Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
