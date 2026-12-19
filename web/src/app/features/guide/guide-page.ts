import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@openng/optimus-ui/button';
import { InputTextModule } from '@openng/optimus-ui/inputtext';
import { SelectButtonModule } from '@openng/optimus-ui/selectbutton';
import { AuthService } from '../../core/auth.service';
import { Icon } from '../../shared/ui/icon';
import { PageHeader } from '../../shared/ui/page-header';
import {
  GROUPS,
  GuideModule,
  LEVEL_LABEL,
  ROLE_ABOUT,
  ROLE_LABEL,
  ROLE_ORDER,
  RoleKey,
  tasksFor,
} from './guide-types';
import {
  GUIDE_MODULES,
  imageSrc,
  isPhoneShot,
  roleFromAccount,
  textParts,
  visibleModules,
} from './guide-utils';

/**
 * The user guide: how to use each part of the system, for people who are not technical.
 * It opens for the role of whoever is signed in. Anyone can look at another role to see what it can do.
 */
@Component({
  selector: 'app-guide-page',
  imports: [
    PageHeader,
    Icon,
    RouterLink,
    FormsModule,
    ButtonModule,
    InputTextModule,
    SelectButtonModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-header
      title="User guide"
      [subtitle]="subtitle()"
      [crumbs]="auth.isPortalUser() ? [] : null"
    />

    <section class="mb-6 rounded-xl bg-card p-4 shadow-sm sm:p-5" aria-label="Choose who you are">
      @if (!auth.isPortalUser()) {
        <p class="mb-2 text-sm font-semibold text-foreground">Show the guide for</p>
        <p-selectbutton
          styleClass="flex flex-wrap"
          [options]="roleOptions"
          optionLabel="label"
          optionValue="value"
          [allowEmpty]="false"
          [ngModel]="role()"
          (ngModelChange)="role.set($event)"
          aria-label="Show the guide for"
        />
        <p class="mt-3 max-w-3xl text-[15px] text-muted-foreground">{{ about() }}</p>
      } @else {
        <p class="max-w-3xl text-[15px] text-foreground">
          This guide is for parents and students. You sign in with the student login and you can
          only see your own child.
        </p>
      }
      <div class="mt-4 max-w-md">
        <label for="guide-search" class="mb-1 block text-sm font-semibold text-foreground"
          >Look for something</label
        >
        <input
          id="guide-search"
          pInputText
          type="search"
          class="w-full"
          placeholder="For example: payment, leave, homework"
          [ngModel]="query()"
          (ngModelChange)="query.set($event)"
        />
      </div>
    </section>

    @if (modules().length === 0) {
      <p class="rounded-xl bg-card p-5 text-muted-foreground shadow-sm">
        Nothing in the guide matches "{{ query() }}". Try another word, or choose "Everyone" above.
      </p>
    } @else {
      <div class="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <!-- Contents: always on a computer, folded away on a phone -->
        <aside
          class="lg:sticky lg:top-4 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto"
        >
          <details class="rounded-xl bg-card p-4 shadow-sm" [open]="wide">
            <summary class="cursor-pointer text-sm font-semibold text-foreground lg:cursor-default">
              Jump to a topic
            </summary>
            <nav aria-label="Topics" class="mt-3">
              @for (g of groups(); track g.id) {
                <p
                  class="mt-3 mb-1 text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase first:mt-0"
                >
                  {{ g.title }}
                </p>
                <ul>
                  @for (m of g.modules; track m.id) {
                    <li>
                      <a
                        [href]="'#' + m.id"
                        class="block rounded-md px-2 py-1 text-[14px] text-foreground-2 hover:bg-accent hover:text-foreground"
                        (click)="jump($event, m.id)"
                        >{{ m.title }}</a
                      >
                    </li>
                  }
                </ul>
              }
            </nav>
          </details>
        </aside>

        <div class="min-w-0">
          <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p class="text-sm text-muted-foreground">
              {{ modules().length }} {{ modules().length === 1 ? 'topic' : 'topics' }}
            </p>
            <p-button
              [label]="expanded() ? 'Fold all steps' : 'Open all steps'"
              severity="secondary"
              [outlined]="true"
              size="small"
              (onClick)="expanded.set(!expanded())"
            />
          </div>

          @if (!auth.isPortalUser()) {
            <details class="mb-6 rounded-xl bg-card p-4 shadow-sm sm:p-5">
              <summary class="cursor-pointer text-[15px] font-semibold text-foreground">
                Who can do what, at a glance
              </summary>
              <p class="mt-2 text-sm text-muted-foreground">
                Full means everything on that page. Some means part of it. View means look only. Own
                means only your own records. A dash means no access.
              </p>
              <div class="mt-3 overflow-x-auto">
                <table class="app-table w-full min-w-[56rem] text-sm">
                  <thead>
                    <tr>
                      <th scope="col" class="px-3 py-2 text-left whitespace-nowrap">
                        Part of the system
                      </th>
                      @for (r of roleOrder; track r) {
                        <th
                          scope="col"
                          class="px-3 py-2 text-left whitespace-nowrap"
                          [class.bg-primary-soft]="r === role()"
                        >
                          {{ roleLabel[r] }}
                        </th>
                      }
                    </tr>
                  </thead>
                  <tbody>
                    @for (m of allModules; track m.id) {
                      <tr>
                        <th scope="row" class="px-3 py-2 text-left font-medium">
                          <a
                            [href]="'#' + m.id"
                            (click)="jump($event, m.id)"
                            class="hover:underline"
                            >{{ m.title }}</a
                          >
                        </th>
                        @for (r of roleOrder; track r) {
                          <td class="px-3 py-2" [class.bg-primary-soft]="r === role()">
                            {{ m.who[r] ? levelLabel[m.who[r]!.level] : '–' }}
                          </td>
                        }
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
            </details>
          }

          @for (g of groups(); track g.id) {
            <h2 class="mt-8 mb-3 text-xl font-bold tracking-tight text-foreground first:mt-0">
              {{ g.title }}
            </h2>
            @for (m of g.modules; track m.id) {
              <article
                [id]="m.id"
                class="mb-5 scroll-mt-4 rounded-xl bg-card p-4 shadow-sm sm:p-6"
                [attr.aria-labelledby]="m.id + '-h'"
              >
                <header class="flex flex-wrap items-start justify-between gap-3">
                  <div class="flex min-w-0 items-start gap-3">
                    <span
                      class="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"
                      ><app-icon [name]="m.icon"
                    /></span>
                    <div class="min-w-0">
                      <h3
                        [id]="m.id + '-h'"
                        class="text-lg font-bold text-foreground"
                        tabindex="-1"
                      >
                        {{ m.title }}
                      </h3>
                      <p class="text-sm text-muted-foreground">Where: {{ m.where }}</p>
                    </div>
                  </div>
                  @if (canOpen(m)) {
                    <a
                      [routerLink]="m.link!.path"
                      class="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                      >Open this page <app-icon name="arrow-right"
                    /></a>
                  }
                </header>

                <p class="mt-3 max-w-3xl text-[15px] text-foreground-2">{{ m.summary }}</p>

                @if (mine(m); as a) {
                  <p class="mt-3 rounded-lg bg-primary-soft p-3 text-sm text-foreground">
                    <strong>For {{ roleLabel[role()!] }} ({{ levelLabel[a.level] }}):</strong>
                    {{ a.note }}
                  </p>
                } @else if (!role()) {
                  <details class="mt-3 text-sm">
                    <summary class="cursor-pointer font-semibold text-foreground">
                      Who can use this
                    </summary>
                    <ul class="mt-2 grid gap-1">
                      @for (r of roleOrder; track r) {
                        @if (m.who[r]; as a) {
                          <li>
                            <strong>{{ roleLabel[r] }} ({{ levelLabel[a.level] }}):</strong>
                            {{ a.note }}
                          </li>
                        }
                      }
                    </ul>
                  </details>
                }

                @for (t of tasks(m); track $index) {
                  <details class="mt-3 rounded-lg border border-border" [open]="expanded()">
                    <summary
                      class="cursor-pointer px-4 py-3 text-[15px] font-semibold text-foreground"
                    >
                      {{ t.title }}
                      @if (!role() && t.roles) {
                        <span class="ml-2 text-xs font-normal text-muted-foreground"
                          >({{ rolesText(t.roles) }})</span
                        >
                      }
                    </summary>
                    <div class="px-4 pb-4">
                      <ol class="grid gap-2.5">
                        @for (s of t.steps; track $index) {
                          <li class="flex gap-3 text-[15px] text-foreground">
                            <span
                              class="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
                              aria-hidden="true"
                              >{{ $index + 1 }}</span
                            >
                            <span
                              ><span class="sr-only">Step {{ $index + 1 }}: </span>
                              @for (p of parts(s); track $index) {
                                <span [class]="p.bold ? 'font-semibold text-primary' : ''">{{
                                  p.text
                                }}</span>
                              }
                            </span>
                          </li>
                        }
                      </ol>
                      @if (t.tip) {
                        <p class="mt-3 rounded-lg bg-amber-soft p-3 text-sm text-amber-ink">
                          <strong>Good to know:</strong> {{ t.tip }}
                        </p>
                      }
                      @if (t.image; as img) {
                        <figure class="mt-4">
                          <a [href]="src(img.file)" target="_blank" rel="noopener" class="block">
                            <img
                              [src]="src(img.file)"
                              [alt]="img.alt"
                              loading="lazy"
                              decoding="async"
                              [attr.width]="phone(img.file) ? 390 : 1280"
                              [attr.height]="phone(img.file) ? 844 : 800"
                              class="h-auto w-full rounded-lg border border-border shadow-sm"
                              [class.max-w-[22rem]]="phone(img.file)"
                              [class.mx-auto]="phone(img.file)"
                            />
                          </a>
                          <figcaption class="mt-1.5 text-center text-xs text-muted-foreground">
                            The numbers in the picture match the steps. Click the picture to see it
                            bigger.
                          </figcaption>
                        </figure>
                      }
                    </div>
                  </details>
                }

                @if (m.good?.length) {
                  <div class="mt-4 text-sm text-muted-foreground">
                    <p class="font-semibold text-foreground">Also good to know</p>
                    <ul class="mt-1 list-disc pl-5">
                      @for (g2 of m.good; track g2) {
                        <li>{{ g2 }}</li>
                      }
                    </ul>
                  </div>
                }
              </article>
            }
          }

          <p class="mt-8 text-center text-sm text-muted-foreground">
            The screenshots use sample data. Names and numbers on your own screen will be different.
            <a href="#top" class="font-semibold underline" (click)="top($event)">Back to the top</a>
          </p>
        </div>
      </div>
    }
  `,
})
export class GuidePage {
  protected readonly auth = inject(AuthService);

  protected readonly allModules = GUIDE_MODULES;
  protected readonly roleOrder = ROLE_ORDER;
  protected readonly roleLabel = ROLE_LABEL;
  protected readonly levelLabel = LEVEL_LABEL;
  protected readonly wide = typeof window !== 'undefined' && window.innerWidth >= 1024;

  protected readonly roleOptions: { label: string; value: RoleKey | null }[] = [
    { label: 'Everyone', value: null },
    ...ROLE_ORDER.map((r) => ({ label: ROLE_LABEL[r], value: r as RoleKey | null })),
  ];

  /** Starts as the role of the person signed in. A family is always shown the family guide. */
  protected readonly role = signal<RoleKey | null>(roleFromAccount(this.auth.me()?.roles ?? []));
  protected readonly query = signal('');
  protected readonly expanded = signal(false);

  protected readonly about = computed(() => {
    const r = this.role();
    return r
      ? ROLE_ABOUT[r]
      : 'Every part of the system, with who can use it. Choose a role above to see only what it can do.';
  });

  protected readonly subtitle = computed(() =>
    this.auth.isPortalUser()
      ? "How to use the family pages and the school's app, in simple steps."
      : 'How to use each part of the school system, in simple steps. Choose who you are to see only what you can do.',
  );

  protected readonly modules = computed(() => visibleModules(this.role(), this.query()));

  /** The visible modules in their groups, for the contents and the page. */
  protected readonly groups = computed(() =>
    GROUPS.map((g) => ({
      ...g,
      modules: this.modules().filter((m) => m.group === g.id),
    })).filter((g) => g.modules.length > 0),
  );

  protected tasks(m: GuideModule) {
    return tasksFor(m, this.role());
  }
  protected mine(m: GuideModule) {
    const r = this.role();
    return r ? m.who[r] : undefined;
  }
  protected rolesText(roles: RoleKey[]) {
    return roles.map((r) => ROLE_LABEL[r]).join(', ');
  }
  protected canOpen(m: GuideModule): boolean {
    const l = m.link;
    if (!l) return false;
    if (l.permission && !this.auth.has(l.permission)) return false;
    if (l.anyPermission && !l.anyPermission.some((p) => this.auth.has(p))) return false;
    // The family pages open for families; the staff pages for staff.
    return l.path.startsWith('/portal') ? this.auth.isPortalUser() : !this.auth.isPortalUser();
  }
  protected parts = textParts;
  protected src = imageSrc;
  protected phone = isPhoneShot;

  protected jump(event: Event, id: string) {
    event.preventDefault();
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el?.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
  }
  protected top(event: Event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
