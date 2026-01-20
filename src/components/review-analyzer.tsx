'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleAnalyzeReview, FormState } from '@/app/reviews/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lightbulb, Smile, Frown, Meh } from 'lucide-react';

const initialState: FormState = {
    message: '',
};

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full md:w-auto">
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                </>
            ) : (
                'Analyze Review'
            )}
        </Button>
    );
}

const SentimentIcon = ({ sentiment }: { sentiment: string }) => {
    switch (sentiment.toLowerCase()) {
        case 'positive':
            return <Smile className="h-8 w-8 text-green-500" />;
        case 'negative':
            return <Frown className="h-8 w-8 text-red-500" />;
        case 'neutral':
            return <Meh className="h-8 w-8 text-yellow-500" />;
        default:
            return null;
    }
};

export default function ReviewAnalyzer() {
    const [state, formAction] = useFormState(handleAnalyzeReview, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state?.message && state.message !== 'Validation failed.' && !state.data) {
             toast({
                title: "Analysis Error",
                description: state.message,
                variant: "destructive",
            });
        }
        if (state?.data) {
            formRef.current?.reset();
        }
    }, [state, toast]);

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Enter Review Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form ref={formRef} action={formAction} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="md:col-span-2 space-y-2">
                                <Label htmlFor="reviewText">Review Text</Label>
                                <Textarea
                                    id="reviewText"
                                    name="reviewText"
                                    placeholder="e.g., 'The developer was great but missed a deadline...'"
                                    rows={5}
                                    required
                                />
                                {state?.fields?.reviewText && <p className="text-sm text-destructive">{state.fields.reviewText}</p>}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="serviceType">Service Type</Label>
                                <Select name="serviceType" required>
                                    <SelectTrigger id="serviceType">
                                        <SelectValue placeholder="Select a service" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="web design">Web Design</SelectItem>
                                        <SelectItem value="plumbing">Plumbing</SelectItem>
                                        <SelectItem value="writing">Writing</SelectItem>
                                        <SelectItem value="graphic design">Graphic Design</SelectItem>
                                        <SelectItem value="consulting">Consulting</SelectItem>
                                    </SelectContent>
                                </Select>
                                {state?.fields?.serviceType && <p className="text-sm text-destructive">{state.fields.serviceType}</p>}
                            </div>
                        </div>

                        <SubmitButton />
                    </form>
                </CardContent>
            </Card>

            {state?.data && (
                <div className="mt-8 space-y-6 animate-in fade-in-50 duration-500">
                    <h2 className="text-2xl font-bold font-headline text-center">Analysis Results</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                            <CardHeader className="flex flex-row items-center gap-4">
                                <SentimentIcon sentiment={state.data.overallSentiment} />
                                <div>
                                    <CardTitle>Overall Sentiment</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-3xl font-bold capitalize">{state.data.overallSentiment}</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center gap-4">
                               <Lightbulb className="h-8 w-8 text-blue-500" />
                                <div>
                                    <CardTitle>Areas for Improvement</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-muted-foreground">{state.data.areasForImprovement}</p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}
        </div>
    );
}
