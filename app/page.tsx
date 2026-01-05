import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground" dir="rtl">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <Badge className="mb-4">کارآموزی پولی گرافیک دیزاین</Badge>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Design Lab – Graphic Design Internship
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10">
          پس از پایان دوره، حداقل <strong>۳ پروژه قابل ارائه در پورتفولیو</strong> + تجربه واقعی کار با منتور خواهید داشت.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg">
            ثبت‌نام محدود (تا ۳۰ دی)
          </Button>
          <Button size="lg" variant="outline" className="text-lg">
            مشاهده نمونه کارها
          </Button>
        </div>
        <p className="mt-8 text-lg text-muted-foreground">
          ظرفیت: فقط ۱۰–۲۰ نفر | شروع دوره: حداکثر ۳۰ دی
        </p>
      </section>

      <Separator />

      {/* ساختار دوره */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          ساختار دوره (۶ هفته‌ای + اختیاری)
        </h2>
        <Accordion type="single" collapsible className="max-w-3xl mx-auto">
          <AccordionItem value="week0">
            <AccordionTrigger>هفته ۰ | Onboarding</AccordionTrigger>
            <AccordionContent>
              آشنایی با مسیر، ابزارها، اصول حرفه‌ای، تست سطح
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week1">
            <AccordionTrigger>هفته ۱ | پایه بازارمحور</AccordionTrigger>
            <AccordionContent>
              خروجی: ۱ پوستر یا پست اینستاگرام + فیدبک ۱به۱
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week2">
            <AccordionTrigger>هفته ۲ | پروژه واقعی ۱ (ساده)</AccordionTrigger>
            <AccordionContent>
              خروجی: فایل نهایی + Mini Case
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week3">
            <AccordionTrigger>هفته ۳ | برندینگ کوچک</AccordionTrigger>
            <AccordionContent>
              لوگو ساده + رنگ و فونت + ۲ کاربرد
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week4">
            <AccordionTrigger>هفته ۴ | پروژه واقعی ۲ (متوسط)</AccordionTrigger>
            <AccordionContent>
              کار با Brief واقعی و اصلاح مشتری
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week5">
            <AccordionTrigger>هفته ۵ | پورتفولیو</AccordionTrigger>
            <AccordionContent>
              انتخاب پروژه‌ها + Case Study + ارائه حرفه‌ای
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="week6">
            <AccordionTrigger>هفته ۶–۸ (اختیاری)</AccordionTrigger>
            <AccordionContent>
              پروژه سخت‌تر و کار تیمی
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Separator />

      {/* مدل منتورینگ */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          مدل منتورینگ
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>فیدبک متنی و صوتی</CardTitle>
            </CardHeader>
            <CardContent>بررسی دقیق هر پروژه</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>اصلاح لایه‌به‌لایه</CardTitle>
            </CardHeader>
            <CardContent>یادگیری حرفه‌ای از جزئیات</CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>۱ لایو هفتگی</CardTitle>
              <CardDescription>۶۰–۹۰ دقیقه + آرشیو</CardDescription>
            </CardHeader>
            <CardContent>پرسش و پاسخ زنده</CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* قیمت‌گذاری */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          پلن‌های قیمت‌گذاری
        </h2>
        <Tabs defaultValue="pro" className="max-w-4xl mx-auto">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="basic">Basic</TabsTrigger>
            <TabsTrigger value="pro">Pro (توصیه شده)</TabsTrigger>
          </TabsList>
          <TabsContent value="basic">
            <Card>
              <CardHeader>
                <CardTitle>Basic</CardTitle>
                <CardDescription>۳–۵ میلیون تومان</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p>✓ آموزش + تمرین</p>
                <p>✓ فیدبک گروهی</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="pro">
            <Card>
              <CardHeader>
                <CardTitle>Pro</CardTitle>
                <CardDescription>۷–۱۰ میلیون تومان</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <p>✓ همه موارد Basic</p>
                <p>✓ پروژه واقعی</p>
                <p>✓ فیدبک ۱به۱</p>
                <p>✓ بررسی پورتفولیو</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      {/* مزیت رقابتی */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          چرا Design Lab متفاوت است؟
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-lg">
          <div className="space-y-4">
            <p className="flex items-center gap-3"><Badge variant="default">✔</Badge> پروژه واقعی</p>
            <p className="flex items-center gap-3"><Badge variant="default">✔</Badge> منتور در دسترس</p>
            <p className="flex items-center gap-3"><Badge variant="default">✔</Badge> پورتفولیو عملی</p>
          </div>
          <div className="space-y-4">
            <p className="flex items-center gap-3"><Badge variant="destructive">✖</Badge> بدون ویدیوی بی‌روح و ضبط‌شده</p>
          </div>
        </div>
      </section>

      {/* CTA نهایی */}
      <section className="bg-primary text-primary-foreground py-20 text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            آماده‌ای طراح حرفه‌ای شی یا فقط آموزش ببینی؟
          </h2>
          <p className="text-xl mb-10 max-w-2xl mx-auto">
            ظرفیت محدود • ثبت‌نام تا ۳۰ دی • فقط ۱۰–۲۰ نفر
          </p>
          <Button size="lg" variant="secondary" className="text-lg">
            همین حالا ثبت‌نام کن
          </Button>
        </div>
      </section>
    </main>
  );
}