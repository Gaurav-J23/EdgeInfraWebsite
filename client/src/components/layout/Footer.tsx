import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">EdgeInfra.Network</h3>
            <p className="text-gray-600">
              Your gateway to secure, reliable infrastructure solutions.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/provider">Provider</Link></li>
              <li><Link href="/consumer">Consumer</Link></li>
              <li><Link href="/security">Security</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Partners</h4>
            <ul className="space-y-2">
              <li><a href="https://xsignon.com" target="_blank" rel="noopener">xSignon</a></li>
              <li><a href="https://rubix.net" target="_blank" rel="noopener">Rubix</a></li>
              <li><a href="https://www.trie.network" target="_blank" rel="noopener">Trie Network</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-gray-600">
          <p>&copy; {new Date().getFullYear()} EdgeInfra.Network. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
