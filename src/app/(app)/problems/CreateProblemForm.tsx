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
    description: z.string().min(30, {
      message: "Description must be at least 30 characters.",
    }),
    tags: z.string().min(1, {
      message: "Please enter at least one tag.",
    }),
  })

export function CreateProblemForm({ setOpen }: { setOpen?: (open: boolean) => void }) {
  const { toast } = useToast()
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      tags: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    // In a real app, you would handle form submission to your backend here.
    // For this mock, we'll just show a toast and log the data.
    console.log({
      ...values,
      tags: values.tags.split(",").map((tag) => tag.trim()),
    })
    toast({
      title: "Problem Posted!",
      description: "Your problem has been successfully posted for the community.",
    })
    form.reset()
    setOpen?.(false)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Problem Title</FormLabel>
                <FormControl>
                  <Input
                    placeholder="e.g., Campus Navigation App for Visually Impaired"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  A short, descriptive title for your problem statement.
                </FormDescription>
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
                    placeholder="Describe the problem in detail. What is the context? What are the challenges?"
                    className="resize-none"
                    rows={5}
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Provide a clear and concise description of the problem you want
                  to solve.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags</FormLabel>
                <FormControl>
                  <Input placeholder="AI, Mobile App, Accessibility" {...field} />
                </FormControl>
                <FormDescription>
                  Add comma-separated tags to categorize your problem.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <DialogFooter>
          <Button type="submit">Post Problem</Button>
        </DialogFooter>
      </form>
    </Form>
  )
}
