import { CreateUserDialog } from "@/features/users/components/create-user-dialog"
import { UsersTable } from "@/features/users/components/users-table"
import { H2, MutedText } from "@/components/ui/typography"
import { requireAdmin } from "@/lib/session"

export default async function AdminUsersPage() {
  const { user } = await requireAdmin()

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <H2>Users</H2>
          <MutedText>
            Public sign-up is disabled. Create password users here; SAML users
            are created on their first sign-in.
          </MutedText>
        </div>
        <CreateUserDialog />
      </div>
      <UsersTable currentUserId={user.id} />
    </div>
  )
}
