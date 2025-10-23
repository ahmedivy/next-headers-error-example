import { api } from "@/lib/api";

export async function UserAvatar() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user = await (api as any).user.currentUser();
  return <pre>{JSON.stringify(user, null, 2)}</pre>;
}
