import {
  Alert,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Input,
} from '@/components/ui';

export default function SampleDesign() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 p-8">
      <main className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-10 shadow-xl">
        <h1 className="text-3xl font-bold">React + Vite + Tailwind + shadcn template</h1>
        <p className="mt-4 text-slate-600">Ready-to-use component and utility setup.</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button>Default Button</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
        </div>

        <div className="mt-8 space-y-4">
          <Input placeholder="Type something..." />
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>shadcn-style card component</CardDescription>
            </CardHeader>
            <p className="text-sm text-slate-600">
              A small example of Radix/shadcn-style component structure with Tailwind styling.
            </p>
          </Card>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="default">Success</Badge>
          </div>
          <Alert title="Welcome" description="Template with all shadcn-style UI kit components" variant="success" />
          <div className="mt-2 flex gap-2 items-center">
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <span className="text-sm text-slate-600">Jane Doe</span>
          </div>
          <Checkbox>Agree to terms</Checkbox>
        </div>
      </main>
    </div>
  );
}
