import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">Design template</h1>
            <Badge variant="secondary">Single page</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            This page is intentionally small but showcases common shadcn-style components and spacing patterns.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary">Secondary</Button>
          <Button>Primary</Button>
        </div>
      </div>

      <Separator />

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Card example</CardTitle>
            <CardDescription>Use this as a starting point for new UI blocks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <div className="text-sm font-medium">Email</div>
              <Input placeholder="name@company.com" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge>Badge</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="ghost">Cancel</Button>
            <Button>Save</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Layout guidance</CardTitle>
            <CardDescription>Where designers typically tweak styles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Global theme tokens live in <span className="font-mono text-foreground/80">app/globals.css</span>.
              </li>
              <li>
                App shell spacing and nav styling live in{" "}
                <span className="font-mono text-foreground/80">components/app-shell.tsx</span>.
              </li>
              <li>
                Component styling primitives live in <span className="font-mono text-foreground/80">components/ui/</span>.
              </li>
            </ul>
          </CardContent>
          <CardFooter>
            <Button variant="outline">Learn more</Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}

