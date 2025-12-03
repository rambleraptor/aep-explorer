import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAppDispatch } from "@/hooks/store";
import { setSettingsAppear } from "@/state/store";

// Home page component that explains what you can do with AEP Explorer
export function Home() {
  const dispatch = useAppDispatch();

  const handleGoToSettings = () => {
    dispatch(setSettingsAppear(true));
  };

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <CardTitle className="text-2xl">Welcome to AEP Explorer</CardTitle>
        <CardDescription className="space-y-2">
          <p>
            A web interface for exploring and interacting with{" "}
            <a
              href="https://aep.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              AEP-compliant
            </a>{" "}
            APIs.
          </p>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6">
          <div>
            <h3 className="font-semibold mb-2">What you can do:</h3>
            <ul className="list-disc list-inside space-y-2 text-sm">
              <li>
                <strong>View Resources:</strong> Browse all resources exposed by your API in an organized hierarchy
              </li>
              <li>
                <strong>Manage Objects:</strong> Filter, search, and navigate through collections of objects
              </li>
              <li>
                <strong>CRUD Operations:</strong> Create, read, update, and delete resources directly from the UI
              </li>
              <li>
                <strong>Explore Relationships:</strong> Understand how resources relate to each other
              </li>
              <li>
                <strong>Custom Methods:</strong> Execute custom API methods defined in your OpenAPI document
              </li>
              <li>
                <strong>Configure Headers:</strong> Set custom headers for API requests
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Getting Started:</h3>
            <p className="text-sm text-muted-foreground mb-3">
              To begin exploring your API, configure your OpenAPI document URL and optional path prefix in the Settings page.
            </p>
            <Button onClick={handleGoToSettings} className="w-full">
              Go to Settings
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
