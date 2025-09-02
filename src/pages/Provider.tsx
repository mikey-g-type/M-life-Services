import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, DollarSign, Star } from "lucide-react";

const Provider = () => {
  const availableOrders = [
    {
      id: 1,
      service: "Water Delivery",
      customer: "John Doe",
      address: "123 Main St, Nairobi",
      details: "Need 20L water bottles delivered",
      price: "KSh 500",
      distance: "2.5 km",
      time: "2 hours ago",
    },
    {
      id: 2,
      service: "House Cleaning",
      customer: "Jane Smith",
      address: "456 Oak Ave, Nairobi",
      details: "3-bedroom house deep cleaning",
      price: "KSh 3,000",
      distance: "1.8 km",
      time: "1 hour ago",
    },
    {
      id: 3,
      service: "Gas Delivery",
      customer: "Mike Johnson",
      address: "789 Pine Rd, Nairobi",
      details: "13kg gas cylinder delivery",
      price: "KSh 2,500",
      distance: "3.2 km",
      time: "30 minutes ago",
    },
  ];

  const myJobs = [
    {
      id: 1,
      service: "Fumigation",
      customer: "Sarah Wilson",
      address: "321 Elm St, Nairobi",
      status: "on_the_way",
      price: "KSh 4,000",
      scheduledTime: "Today, 2:00 PM",
    },
    {
      id: 2,
      service: "Water Delivery",
      customer: "Robert Brown",
      address: "654 Maple Dr, Nairobi",
      status: "accepted",
      price: "KSh 800",
      scheduledTime: "Tomorrow, 10:00 AM",
    },
  ];

  const stats = {
    totalEarnings: "KSh 45,230",
    completedJobs: 127,
    rating: 4.8,
    responseTime: "< 5 min",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Provider Dashboard</h1>
          <p className="text-muted-foreground">Manage your service orders and track earnings</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <DollarSign className="w-5 h-5 text-success" />
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-2xl font-bold text-foreground">{stats.totalEarnings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Completed Jobs</p>
                  <p className="text-2xl font-bold text-foreground">{stats.completedJobs}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-warning" />
                <div>
                  <p className="text-sm text-muted-foreground">Rating</p>
                  <p className="text-2xl font-bold text-foreground">{stats.rating}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5 text-secondary" />
                <div>
                  <p className="text-sm text-muted-foreground">Response Time</p>
                  <p className="text-2xl font-bold text-foreground">{stats.responseTime}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Orders */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Available Orders Near You</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {availableOrders.map((order) => (
                  <Card key={order.id} className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">{order.service}</h4>
                          <p className="text-sm text-muted-foreground">{order.customer}</p>
                        </div>
                        <Badge variant="secondary">{order.price}</Badge>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {order.address} • {order.distance}
                        </div>
                        <p className="text-sm">{order.details}</p>
                        <p className="text-xs text-muted-foreground">Posted {order.time}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="hero" size="sm" className="flex-1">
                          Accept
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          View Details
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* My Active Jobs */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>My Active Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {myJobs.map((job) => (
                  <Card key={job.id} className="border-l-4 border-l-secondary">
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">{job.service}</h4>
                          <p className="text-sm text-muted-foreground">{job.customer}</p>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={job.status === "on_the_way" ? "default" : "secondary"}
                          >
                            {job.status.replace("_", " ")}
                          </Badge>
                          <p className="text-sm font-medium text-foreground mt-1">{job.price}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-2" />
                          {job.address}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {job.scheduledTime}
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        {job.status === "accepted" && (
                          <Button variant="service" size="sm" className="flex-1">
                            Start Journey
                          </Button>
                        )}
                        {job.status === "on_the_way" && (
                          <Button variant="secondary" size="sm" className="flex-1">
                            Mark Completed
                          </Button>
                        )}
                        <Button variant="outline" size="sm">
                          Contact Customer
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Provider;