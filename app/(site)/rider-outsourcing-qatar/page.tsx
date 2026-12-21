import { ServiceLanding, serviceMetadata } from "@/components/content/ServiceLanding";

const PATH = "/rider-outsourcing-qatar";

export const metadata = serviceMetadata(PATH);

export default function Page() {
  return <ServiceLanding path={PATH} />;
}
