type PropertyCardProps = {
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  matchScore: number;
};

export default function PropertyCard(props: PropertyCardProps) {
  return (
    <div>
      {/* Build your card here */}
      <PropertyCard
  title="Modern 2-Bed Apartment"
  location="Pretoria East"
  price={8500}
  bedrooms={2}
  bathrooms={1}
  matchScore={92}
/>
    </div>
  );
}