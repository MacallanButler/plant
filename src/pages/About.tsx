import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const About = () => {
    return (
        <div className="max-w-5xl mx-auto space-y-16 animate-in fade-in duration-700">
            {/* Intro */}
            <section className="text-center space-y-6 max-w-3xl mx-auto">
                <h1 className="text-4xl font-bold text-nursery-green">Rooted in Community</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">
                    Pot & Petal started as a small weekend popup in 2020. Since then, we've grown into a full sanctuary for plant lovers.
                    We believe that everyone deserves a green sanctuary, no matter how small their space.
                </p>
            </section>

            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-bold text-nursery-dark">Visit Us</h2>

                    <div className="space-y-6">
                        <Card className="border-none shadow-sm bg-white/50">
                            <CardContent className="flex items-start gap-4 p-6">
                                <MapPin className="w-6 h-6 text-nursery-terra shrink-0" />
                                <div>
                                    <h3 className="font-semibold mb-1">Our Nursery</h3>
                                    <p className="text-muted-foreground">123 Greenleaf Avenue<br />Portland, OR 97204</p>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-none shadow-sm bg-white/50">
                            <CardContent className="flex items-start gap-4 p-6">
                                <Clock className="w-6 h-6 text-nursery-terra shrink-0" />
                                <div>
                                    <h3 className="font-semibold mb-1">Hours</h3>
                                    <p className="text-muted-foreground">Tue - Sun: 10am - 6pm<br />Mon: Closed for watering</p>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1 gap-2">
                                <Phone className="w-4 h-4" /> (503) 555-0123
                            </Button>
                            <Button variant="outline" className="flex-1 gap-2">
                                <Mail className="w-4 h-4" /> hello@potandpetal.com
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                    <h2 className="text-2xl font-bold text-nursery-dark mb-6">Send a Message</h2>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Name</label>
                            <Input placeholder="Your name" className="bg-slate-50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Email</label>
                            <Input placeholder="your@email.com" className="bg-slate-50" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Message</label>
                            <textarea
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                placeholder="How can we help you grow?"
                            />
                        </div>
                        <Button type="submit" variant="nursery" className="w-full">
                            Send Message
                        </Button>
                    </form>
                </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-slate-100 rounded-2xl flex items-center justify-center text-muted-foreground border-2 border-dashed border-slate-200">
                <div className="text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>Interactive Map Embed Would Go Here</p>
                </div>
            </div>
        </div>
    );
};

export default About;
