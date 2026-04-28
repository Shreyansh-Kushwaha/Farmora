import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Languages } from "lucide-react";

export const metadata = { title: "Settings · Smart Farming Advisor" };

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Profile, farm details, language, and notifications." />

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>How you appear across the app.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div><Label>Full name</Label><Input className="mt-1.5" defaultValue="Shreyansh Patil" /></div>
          <div><Label>Phone</Label><Input className="mt-1.5" defaultValue="+91 98765 43210" /></div>
          <div><Label>Email</Label><Input className="mt-1.5" defaultValue="shreyansh@greenfields.in" /></div>
          <div><Label>Pincode</Label><Input className="mt-1.5" defaultValue="422001" /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Farm</CardTitle>
          <CardDescription>Used to fetch hyperlocal weather and market data.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div><Label>Farm name</Label><Input className="mt-1.5" defaultValue="Greenfields Estate" /></div>
          <div><Label>Total acreage</Label><Input className="mt-1.5" defaultValue="12.4" /></div>
          <div><Label>Location</Label><Input className="mt-1.5" defaultValue="Nashik, Maharashtra" /></div>
          <div><Label>Primary crop</Label><Input className="mt-1.5" defaultValue="Tomato" /></div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Languages className="h-4 w-4" /> Language & voice</CardTitle>
          <CardDescription>Choose your preferred app language. Voice support is enabled where available.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { code: "en", label: "English", voice: true },
            { code: "hi", label: "हिन्दी (Hindi)", voice: true },
            { code: "mr", label: "मराठी (Marathi)", voice: true },
            { code: "ta", label: "தமிழ் (Tamil)", voice: false },
            { code: "ml", label: "മലയാളം (Malayalam)", voice: false },
          ].map((l) => (
            <div key={l.code} className="flex items-center justify-between rounded-xl border p-3">
              <div className="flex items-center gap-3">
                <input type="radio" name="lang" defaultChecked={l.code === "en"} className="accent-leaf-600" />
                <span className="text-sm font-medium">{l.label}</span>
                {l.voice && <Badge variant="success">Voice</Badge>}
              </div>
              <span className="text-xs text-muted-foreground">{l.code.toUpperCase()}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what triggers an alert and how we deliver it.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: "Heavy rain warnings", desc: "Push when forecast exceeds 25 mm in 48h" },
            { label: "Disease outbreak nearby", desc: "When farms within 10 km report a match" },
            { label: "Irrigation reminders", desc: "Daily morning summary" },
            { label: "Market price spikes", desc: "When ±5% within 24h on tracked crops" },
            { label: "Fertilizer due", desc: "Based on your application schedule" },
          ].map((n, i) => (
            <div key={n.label} className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{n.label}</p>
                <p className="text-xs text-muted-foreground">{n.desc}</p>
              </div>
              <Switch defaultChecked={i !== 4} />
            </div>
          ))}
          <Separator />
          <div className="flex items-center justify-between">
            <p className="text-sm">Delivery</p>
            <div className="flex items-center gap-3 text-xs">
              <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-leaf-600" /> Push</label>
              <label className="flex items-center gap-1.5"><input type="checkbox" defaultChecked className="accent-leaf-600" /> SMS</label>
              <label className="flex items-center gap-1.5"><input type="checkbox" className="accent-leaf-600" /> Email</label>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save changes</Button>
      </div>
    </div>
  );
}
