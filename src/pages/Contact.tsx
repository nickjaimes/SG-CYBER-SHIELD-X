import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Building, 
  Globe,
  Clock,
  Send,
  Users,
  AlertTriangle
} from "lucide-react";
import Navigation from "@/components/Navigation";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  company: z.string().trim().max(100, "Company name must be less than 100 characters").optional(),
  inquiryType: z.string().min(1, "Please select an inquiry type"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000, "Message must be less than 1000 characters")
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      inquiryType: "",
      message: ""
    }
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent Successfully",
        description: "We'll get back to you within 24 hours.",
      });
      
      form.reset();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "contact@sgcybershieldx.com",
      link: "mailto:contact@sgcybershieldx.com"
    },
    {
      icon: Phone,
      label: "24/7 Emergency",
      value: "+65 6800-CYBER",
      link: "tel:+6568002937"
    },
    {
      icon: MapPin,
      label: "Headquarters",
      value: "Singapore Cyber Defense Center\n1 Fusionopolis Way, Singapore",
      link: "#"
    },
    {
      icon: Clock,
      label: "Response Time",
      value: "< 4 hours (business)\n< 15 minutes (critical)",
      link: "#"
    }
  ];

  const inquiryTypes = [
    { value: "personal", label: "Personal Protection" },
    { value: "business", label: "Business Defense" },
    { value: "enterprise", label: "Enterprise/Government" },
    { value: "partnership", label: "Partnership Inquiry" },
    { value: "technical", label: "Technical Support" },
    { value: "media", label: "Media/Press" },
    { value: "emergency", label: "Security Emergency" }
  ];

  const offices = [
    {
      city: "Singapore",
      address: "1 Fusionopolis Way\nSingapore 138632",
      role: "Global Headquarters",
      icon: Globe
    },
    {
      city: "Washington D.C.",
      address: "1800 K Street NW\nWashington, DC 20006",
      role: "Americas Operations",
      icon: Building
    },
    {
      city: "London",
      address: "25 Canada Square\nCanary Wharf, London E14 5LQ",
      role: "Europe & Africa",
      icon: Shield
    },
    {
      city: "Tokyo",
      address: "1-1-1 Otemachi\nChiyoda-ku, Tokyo 100-0004",
      role: "Asia-Pacific",
      icon: Users
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">
              <Send className="w-4 h-4 mr-2" />
              Get In Touch
            </Badge>
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Contact Our Defense Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Whether you need immediate protection, have questions about our platform, 
              or want to explore enterprise partnerships - we're here to help secure your digital world.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-primary" />
                    Send Us a Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form below and our security experts will get back to you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email Address *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@company.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company/Organization</FormLabel>
                              <FormControl>
                                <Input placeholder="Your Company" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="inquiryType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Inquiry Type *</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select inquiry type" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  {inquiryTypes.map((type) => (
                                    <SelectItem key={type.value} value={type.value}>
                                      {type.label}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message *</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Tell us how we can help protect you..."
                                className="min-h-[120px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="w-full"
                        variant="cyber"
                        size="lg"
                      >
                        {isSubmitting ? "Sending..." : "Send Secure Message"}
                        <Send className="w-4 h-4 ml-2" />
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Emergency Alert */}
              <Card className="bg-destructive/10 border border-destructive/30">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <AlertTriangle className="w-6 h-6 text-destructive mt-1" />
                    <div>
                      <h4 className="font-semibold text-destructive mb-1">Security Emergency?</h4>
                      <p className="text-sm text-muted-foreground">
                        If you're under active cyber attack, call our emergency response team immediately.
                      </p>
                    </div>
                  </div>
                  <Button variant="destructive" className="w-full">
                    <Phone className="w-4 h-4 mr-2" />
                    Emergency Hotline
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Details */}
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <info.icon className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <div className="font-medium text-sm">{info.label}</div>
                        <div className="text-sm text-muted-foreground whitespace-pre-line">
                          {info.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Response Time */}
              <Card className="bg-primary/10 border border-primary/30">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Guaranteed Response</h4>
                  <p className="text-sm text-muted-foreground">
                    We respond to all inquiries within 4 hours during business hours, 
                    and critical security matters within 15 minutes, 24/7.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Global Offices */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Global Presence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {offices.map((office, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur-sm text-center">
                  <CardContent className="p-6">
                    <office.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h4 className="font-semibold mb-1">{office.city}</h4>
                    <p className="text-xs text-muted-foreground mb-3">{office.role}</p>
                    <p className="text-xs text-muted-foreground whitespace-pre-line">
                      {office.address}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Support Resources */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-center mb-6">Support Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Documentation</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Comprehensive guides, API docs, and integration tutorials
                </p>
                <Button variant="outline" size="sm">View Docs</Button>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Community Forum</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Connect with other users and security professionals
                </p>
                <Button variant="outline" size="sm">Join Forum</Button>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Status Page</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Real-time system status and maintenance updates
                </p>
                <Button variant="outline" size="sm">Check Status</Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;