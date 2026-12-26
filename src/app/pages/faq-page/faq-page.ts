import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {RouterLink} from '@angular/router';
import {FAQ_ITEMS} from '../../data/fitness.data';

@Component({
  selector: 'app-faq-page',
  imports: [MatIconModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="faq" class="border-b border-stone-200/80 bg-[#FAF9F7] py-12 sm:py-16 lg:py-20">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <p class="text-xs font-semibold tracking-wider text-[#0E7484] uppercase">
            Common Questions
          </p>
          <h1 class="font-display mt-1 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p class="mt-2 text-sm text-slate-600">
            Answers based strictly on confirmed facility details at M/S DREAMBIG FITNESS, Sanaswadi, Shirur, Pune.
          </p>
        </div>

        <div class="mt-8 space-y-3 sm:mt-10">
          @for (faq of faqs; track faq.id) {
            <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                type="button"
                (click)="toggleFaq(faq.id)"
                [attr.aria-expanded]="openFaqId() === faq.id"
                class="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 sm:px-5 sm:py-4"
              >
                <span class="text-sm font-semibold text-slate-900 sm:text-base">
                  {{ faq.question }}
                </span>
                <mat-icon class="shrink-0 text-slate-500">
                  {{ openFaqId() === faq.id ? 'expand_less' : 'expand_more' }}
                </mat-icon>
              </button>

              @if (openFaqId() === faq.id) {
                <div class="border-t border-slate-100 px-4 py-3.5 text-sm leading-relaxed text-slate-600 sm:px-5 sm:py-4">
                  {{ faq.answer }}
                </div>
              }
            </div>
          }
        </div>

        <div class="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#1C9FB2]/30 bg-[#EFFAFB] p-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 class="font-display text-2xl font-bold text-slate-900">Still have a question?</h2>
            <p class="mt-1 text-sm text-slate-700">Reach out to our reception desk or submit an enquiry online.</p>
          </div>
          <a
            routerLink="/contact"
            class="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B93815] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B2B0E]"
          >
            <mat-icon class="!text-[18px] !leading-[18px]">support_agent</mat-icon>
            <span>Go to Contact Page</span>
          </a>
        </div>
      </div>
    </section>
  `,
})
export class FaqPage {
  readonly faqs = FAQ_ITEMS;
  readonly openFaqId = signal<number | null>(1);

  toggleFaq(id: number): void {
    this.openFaqId.update((current) => (current === id ? null : id));
  }
}
