
"use client";

import { useState } from "react";
import { MainLayout } from "@/components/main-layout";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "./ui/card";
import { Button } from "./ui/button";
import { Check } from "lucide-react";

interface Plan {
    name: string;
    description: string;
    price: {
        KE: number;
        SO: number;
    };
    currency: {
        KE: string;
        SO: string;
    },
    features: string[];
}

const subscriptionPlans: Plan[] = [
    {
        name: "Basic",
        description: "For small businesses just getting started.",
        price: { KE: 2500, SO: 20 },
        currency: { KE: "KES", SO: "USD" },
        features: ["Up to 5 employees", "Basic POS", "Inventory Tracking", "Email Support"],
    },
    {
        name: "Pro",
        description: "For growing businesses that need more features.",
        price: { KE: 7500, SO: 60 },
        currency: { KE: "KES", SO: "USD" },
        features: ["Up to 20 employees", "Advanced POS & Reporting", "Customer Management", "Priority Support"],
    },
    {
        name: "Enterprise",
        description: "For large businesses with complex needs.",
        price: { KE: 20000, SO: 150 },
        currency: { KE: "KES", SO: "USD" },
        features: ["Unlimited employees", "Multi-store support", "API Access", "Dedicated Account Manager"],
    },
];

export function SubscriptionPage() {
    const { currentCompany } = useApp();
    const [currentPlan, setCurrentPlan] = useState("Pro"); // Mock current plan

    const formatCurrency = (amount: number, currency: string) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
    }

    if (!currentCompany) {
        return <MainLayout><div>Loading...</div></MainLayout>;
    }

    const country = currentCompany.country;

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex flex-col space-y-2 text-center">
                    <h1 className="text-3xl font-bold">Subscription Plans</h1>
                    <p className="text-muted-foreground">Choose the plan that's right for your business.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {subscriptionPlans.map(plan => (
                        <Card key={plan.name} className={`flex flex-col ${plan.name === currentPlan ? 'border-primary' : ''}`}>
                            <CardHeader>
                                <CardTitle>{plan.name}</CardTitle>
                                <CardDescription>{plan.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-1 space-y-4">
                                <div className="text-4xl font-bold">
                                    {formatCurrency(plan.price[country], plan.currency[country])}
                                    <span className="text-sm font-normal text-muted-foreground">/month</span>
                                </div>
                                <ul className="space-y-2 text-sm">
                                    {plan.features.map(feature => (
                                        <li key={feature} className="flex items-center">
                                            <Check className="mr-2 h-4 w-4 text-green-500" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                            <CardFooter>
                                {plan.name === currentPlan ? (
                                    <Button disabled className="w-full">Current Plan</Button>
                                ) : (
                                    <Button className="w-full" onClick={() => setCurrentPlan(plan.name)}>Choose Plan</Button>
                                )}
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </MainLayout>
    );
}
