import ReviewAnalyzer from "@/components/review-analyzer";
import { Bot } from "lucide-react";

export default function ReviewAnalysisPage() {
    return (
        <div className="container mx-auto max-w-4xl py-12">
            <div className="text-center mb-12">
                <div className="flex justify-center items-center mb-4">
                    <Bot className="h-12 w-12 text-primary" />
                </div>
                <h1 className="text-4xl font-bold font-headline tracking-tight">
                    Review Insights AI
                </h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    Leverage the power of AI to gain actionable insights from customer feedback. 
                    Analyze reviews to understand sentiment and identify key areas for improvement in your service.
                </p>
            </div>

            <ReviewAnalyzer />
        </div>
    );
}
