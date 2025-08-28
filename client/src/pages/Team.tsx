import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Team() {
  return (
    <section className="bg-gradient-to-r from-slate-800 to-blue-950 text-white min-h-screen py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Meet the Team</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* Sample Team Member */}
          <Card className="bg-gray-900 text-white">
            <CardContent className="p-6 text-center">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src="/team/annika.jpg" alt="Annika" />
                <AvatarFallback>AP</AvatarFallback>
              </Avatar>
              <h3 className="text-xl font-bold mb-2">Annika Paruchuri</h3>
              <p className="text-gray-400 text-sm mb-1">Lead UX Designer</p>
              <p className="text-gray-500 text-sm">
                Focused on creating seamless and human-centered infrastructure experiences.
              </p>
            </CardContent>
          </Card>

          {/* Repeat for other team members */}
          {/* Example: Add more <Card> blocks with details for each team member */}
        </div>
      </div>
    </section>
  );
}
