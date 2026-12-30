import { CreateSamlProviderDialog } from "@/features/sso/components/create-saml-provider-dialog"
import { SamlProviders } from "@/features/sso/components/saml-providers"
import { H2, MutedText } from "@/components/ui/typography"

export default function AdminSamlPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <H2>SAML providers</H2>
          <MutedText>
            Users whose email domain matches a provider can sign in with SSO.
            They are created on first sign-in with the role User.
          </MutedText>
        </div>
        <CreateSamlProviderDialog />
      </div>
      <SamlProviders />
    </div>
  )
}
