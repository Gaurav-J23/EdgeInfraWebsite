
import { Card } from "@/components/ui/card";

export default function BecomeProvider() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Become a Provider</h1>

      <div className="grid gap-8 mb-8">
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">1. Register as a Provider</h2>
          <p>Join our network of infrastructure providers and reach global customers.</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">2. List Your Infrastructure</h2>
          <p>Specify your available resources and set competitive pricing.</p>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-4">3. Get Verified</h2>
          <p>Complete our verification process to ensure quality and reliability.</p>
        </Card>
      </div>

      <div className="max-w-md">
        <form className="space-y-4">
          <div>
            <label className="block mb-2 font-bold">What are you providing?</label>
            <textarea className="w-full p-2 border rounded" rows={3}></textarea>
          </div>
          
          <div>
            <label className="block mb-2 font-bold">What is the component name?</label>
            <input type="text" className="w-full p-2 border rounded" />
          </div>
        </form>
      </div>
    </div>
  );
}
