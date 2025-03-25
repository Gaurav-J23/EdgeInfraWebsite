
import { Card } from "@/components/ui/card";

export default function BecomeBuyer() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Become a Buyer</h1>
      
      <div className="grid gap-8">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">1. Create Your Account</h2>
          <p>Sign up for an EdgeInfra.Network account to access our global infrastructure marketplace.</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">2. Specify Your Requirements</h2>
          <p>Define your infrastructure needs, including compute, storage, and networking requirements.</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">3. Browse Available Resources</h2>
          <p>Explore our marketplace of verified infrastructure providers and compare offerings.</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">4. Connect & Deploy</h2>
          <p>Select your preferred provider and deploy your infrastructure with just a few clicks.</p>
        </Card>
      </div>
    </div>
  );
}
