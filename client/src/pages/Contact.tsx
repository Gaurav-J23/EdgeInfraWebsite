import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function Contact() {
  return (
    <section className="bg-white min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-4xl font-bold text-center mb-10 text-gray-900">Contact Us</h1>

        <form className="space-y-6 bg-gray-100 p-8 rounded-md shadow">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <Input type="text" placeholder="Your full name" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <Input type="email" placeholder="you@example.com" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
            <Textarea placeholder="How can we help you?" rows={5} />
          </div>

          <Button type="submit" className="w-full bg-blue-800 text-white hover:bg-blue-900">
            Send Message
          </Button>
        </form>

        <div className="mt-10 text-center text-sm text-gray-500">
          Or email us directly at <a href="mailto:contact@edgeinfra.network" className="text-blue-700 underline">contact@edgeinfra.network</a>
        </div>
      </div>
    </section>
  );
}
