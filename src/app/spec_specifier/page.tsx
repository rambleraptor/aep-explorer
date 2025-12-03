import { OASSelector } from "@/components/oas-selector";
import { Home } from "@/components/home";
import { useAppSelector } from "@/hooks/store";
import { schemaState, selectSettingsAppear } from "@/state/store";

export default function SpecSpecifierPage() {
  const state = useAppSelector(schemaState);
  const settingsAppear = useAppSelector(selectSettingsAppear);

  if(state == 'unset') {
    return (
      <div className="flex h-screen w-full items-center justify-center px-4">
        {settingsAppear ? <OASSelector /> : <Home />}
      </div>
    )
  } else {
    return <div />
  }
}
