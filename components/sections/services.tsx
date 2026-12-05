import { services } from "@/content/services";
import { ServiceCard } from "@/components/ui/service-card";

export function Services() {
  return (
    <section className="service-section pb-5" id="services">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</section>
  );
}
