import { Component } from '@angular/core';
import {
  AccordionGroup,
  AccordionTrigger,
  AccordionPanel,
  AccordionContent,
} from '@angular/aria/accordion';

@Component({
  selector: 'app-root',
  imports: [AccordionGroup, AccordionTrigger, AccordionPanel, AccordionContent],
  template: `
    <div class="p-6 lg:p-12 flex flex-col gap-6 max-w-7xl items-center mx-auto">
      <h1 class="text-xl md:text-2xl tracking-tight mb-6">Nested Accordion Issue</h1>
      <div ngAccordionGroup multiExpandable class="w-full max-w-3xl mx-auto space-y-4">
        <div class="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-sm">
          <!-- parent trigger -->
          <button
            type="button"
            ngAccordionTrigger
            [panel]="parentPanel1"
            #parentTrigger1="ngAccordionTrigger"
            class="flex items-center justify-between w-full p-4 font-medium text-left text-gray-900 transition-colors bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 hover:bg-gray-50"
          >
            <span>1. Platform Settings</span>
            <svg
              class="w-5 h-5 text-gray-500 transition-transform duration-300"
              [class.rotate-180]="parentTrigger1.expanded()"
              aria-hidden="true"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <div
            class="grid transition-all duration-300 ease-in-out"
            [class.grid-rows-[1fr]]="parentTrigger1.expanded()"
            [class.opacity-100]="parentTrigger1.expanded()"
            [class.grid-rows-[0fr]]="!parentTrigger1.expanded()"
            [class.opacity-0]="!parentTrigger1.expanded()"
          >
            <div class="overflow-hidden">
              <div
                ngAccordionPanel
                #parentPanel1="ngAccordionPanel"
                class="p-4 border-t border-gray-100 bg-gray-50"
              >
                <ng-template ngAccordionContent>
                  <p class="mb-4 text-sm text-gray-600">
                    Configure your platform preferences below. Open the nested accordion to dive
                    deeper into specific module settings.
                  </p>

                  <div ngAccordionGroup class="pl-4 ml-2 space-y-3 border-l-2 border-gray-200">
                    <div class="overflow-hidden bg-white border border-gray-200 rounded-md">
                      <!-- child trigger -->
                      <button
                        type="button"
                        ngAccordionTrigger
                        [panel]="nestedPanel1"
                        #nestedTrigger1="ngAccordionTrigger"
                        class="flex items-center justify-between w-full p-3 text-sm font-medium text-left text-gray-800 transition-colors hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                      >
                        <span
                          >API Configuration - Open: {{ nestedTrigger1.expanded() }} (does not
                          work)</span
                        >
                        <svg
                          class="w-4 h-4 text-gray-400 transition-transform duration-300"
                          [class.rotate-180]="nestedTrigger1.expanded()"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </button>

                      <div
                        class="grid transition-all duration-300 ease-in-out"
                        [class.grid-rows-[1fr]]="nestedTrigger1.expanded()"
                        [class.opacity-100]="nestedTrigger1.expanded()"
                        [class.grid-rows-[0fr]]="!nestedTrigger1.expanded()"
                        [class.opacity-0]="!nestedTrigger1.expanded()"
                      >
                        <div class="overflow-hidden">
                          <div
                            ngAccordionPanel
                            #nestedPanel1="ngAccordionPanel"
                            class="p-3 text-sm text-gray-600 bg-white border-t border-gray-100"
                          >
                            Manage your API keys, usage limits, and webhook endpoints here.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ng-template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class App {}
