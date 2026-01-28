import { useUser } from "@/hooks/use-auth";
import { DashboardLayout } from "@/components/ui-custom/DashboardLayout";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const { user } = useUser();

  if (!user) return null;

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Profile Settings</h1>
        
        <Card className="bg-card border-white/5 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 to-secondary/20" />
          <div className="px-8 -mt-12 mb-6 flex justify-between items-end">
             <Avatar className="w-24 h-24 border-4 border-card shadow-xl">
               <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                 {user.username.charAt(0).toUpperCase()}
               </AvatarFallback>
             </Avatar>
             <Badge className="mb-4 bg-primary text-primary-foreground hover:bg-primary/90">
               {user.role}
             </Badge>
          </div>

          <CardContent className="space-y-6">
            <div className="grid gap-2">
              <Label>Username</Label>
              <Input value={user.username} disabled className="bg-white/5 border-white/10" />
            </div>

            <div className="grid gap-2">
              <Label>Verification Status</Label>
              <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/10">
                <div className={`w-3 h-3 rounded-full ${
                  user.verificationStatus === 'verified' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-yellow-500'
                }`} />
                <span className="capitalize font-medium">{user.verificationStatus}</span>
                {user.verificationStatus !== 'verified' && (
                  <Button variant="link" className="ml-auto text-primary p-0 h-auto">
                    Request Verification
                  </Button>
                )}
              </div>
            </div>

            <div className="grid gap-2">
               <Label>Company Name</Label>
               <Input placeholder="Enter your startup name" className="bg-background border-white/10" />
            </div>

            <div className="pt-4 flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
