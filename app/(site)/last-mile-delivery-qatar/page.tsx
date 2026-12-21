import { ServiceLanding, serviceMetadata } from "@/components/content/ServiceLanding";

const PATH = "/last-mile-delivery-qatar";

export const metadata = serviceMetadata(PATH);

export default function Page() {
  return <ServiceLanding path={PATH} />;
}
