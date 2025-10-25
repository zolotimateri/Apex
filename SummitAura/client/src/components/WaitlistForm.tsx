import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertWaitlistSignupSchema, type InsertWaitlistSignup } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface WaitlistFormProps {
  variant?: "default" | "compact";
}

export function WaitlistForm({ variant = "default" }: WaitlistFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertWaitlistSignup>({
    resolver: zodResolver(insertWaitlistSignupSchema),
    defaultValues: {
      email: "",
      name: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertWaitlistSignup) => {
      const response = await apiRequest("POST", "/api/waitlist", data);
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Welcome to the Founders' Circle!",
        description: "You'll be among the first to know when we launch.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/waitlist"] });
    },
    onError: (error: Error) => {
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: error.message || "Please try again later.",
      });
    },
  });

  const onSubmit = (data: InsertWaitlistSignup) => {
    mutation.mutate(data);
  };

  if (variant === "compact") {
    return (
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex-1">
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="Enter your email"
                    disabled={mutation.isPending}
                    data-testid="input-waitlist-email"
                    className="h-11"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={mutation.isPending}
            data-testid="button-waitlist-submit"
            className="h-11 px-8"
          >
            {mutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Joining...
              </>
            ) : (
              "Join Waitlist"
            )}
          </Button>
        </form>
      </Form>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 max-w-md mx-auto"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name (Optional)</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Your name"
                  disabled={mutation.isPending}
                  data-testid="input-waitlist-name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="email"
                  placeholder="your@email.com"
                  disabled={mutation.isPending}
                  data-testid="input-waitlist-email-full"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={mutation.isPending}
          data-testid="button-waitlist-submit-full"
          className="w-full"
          size="lg"
        >
          {mutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Joining the Circle...
            </>
          ) : (
            "Join the Founders' Circle"
          )}
        </Button>
        <p className="text-xs text-center text-muted-foreground">
          We respect your privacy. No spam, ever.
        </p>
      </form>
    </Form>
  );
}
