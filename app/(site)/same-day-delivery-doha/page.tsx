import { ServiceLanding, serviceMetadata } from "@/components/content/ServiceLanding";

const PATH = "/same-day-delivery-doha";

export const metadata = serviceMetadata(PATH);

export default function Page() {
  return <ServiceLanding path={PATH} />;
}
