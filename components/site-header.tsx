import { Suspense } from "react";
import { UserAvatar } from "./user-avatar";

export function SiteHeader() {
  return (
    <header>
      <h1>Site Header</h1>
      <Suspense>
        <UserAvatar />
      </Suspense>
    </header>
  );
}
