# Form Components

Accessible form primitives built on **react-hook-form** and **@radix-ui/react-slot**, aligned with the HC-DE design system.

## Usage

```jsx
'use client';

import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/form';
import { Button, Input } from '@/components/ui';

export function PatientContactForm() {
  const form = useForm({
    defaultValues: {
      email: '',
    },
  });

  function onSubmit(values) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-md">
        <FormField
          control={form.control}
          name="email"
          rules={{
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email address',
            },
          }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" placeholder="patient@example.com" {...field} />
              </FormControl>
              <FormDescription>
                We will use this email for appointment confirmations.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Save contact</Button>
      </form>
    </Form>
  );
}
```

## Components

| Component        | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `Form`           | Re-exports `FormProvider` from react-hook-form       |
| `FormField`      | Wraps `Controller` with field context                 |
| `FormItem`       | Layout wrapper with generated IDs                    |
| `FormLabel`      | Accessible label linked to the control               |
| `FormControl`    | Slot that merges props onto child inputs             |
| `FormDescription`| Helper text below the field                          |
| `FormMessage`    | Validation error message                             |

## Notes

- Wrap your page or section with `Form` and spread the `useForm()` return value.
- Use `FormControl` as a direct parent of UI inputs (`Input`, `Textarea`, `Select`, etc.).
- `FormMessage` automatically displays validation errors from react-hook-form.
