import { Bolt } from "./nucleo/bolt";
import { Calendar6 } from "./nucleo/calendar6";
import { ChartLine } from "./nucleo/chart-line";
import { ConnectedDots4 } from "./nucleo/connected-dots4";
import { CreditCard } from "./nucleo/credit-card";
import { CursorRays } from "./nucleo/cursor-rays";
import { Flask } from "./nucleo/flask";
import { Folder } from "./nucleo/folder";
import { Gear3 } from "./nucleo/gear3";
import { Gift } from "./nucleo/gift";
import { Globe } from "./nucleo/globe";
import { Hyperlink } from "./nucleo/hyperlink";
import { InvoiceDollar } from "./nucleo/invoice-dollar";
import { License } from "./nucleo/license";
import { MarketingTarget } from "./nucleo/marketing-target";
import { PaperPlane } from "./nucleo/paper-plane";
import { PercentageArrowDown } from "./nucleo/percentage-arrow-down";
import { ShieldKeyhole } from "./nucleo/shield-keyhole";
import { Sparkle3 } from "./nucleo/sparkle3";
import { SquareLayoutGrid5 } from "./nucleo/square-layout-grid5";
import { UserCrown } from "./nucleo/user-crown";
import { Users2 } from "./nucleo/users2";
import { UsersSettings } from "./nucleo/users-settings";
import { Versions2 } from "./nucleo/versions2";
import { Webhook } from "./nucleo/webhook";
import { Slack } from "./slack";

export const PLAN_FEATURE_ICONS = {
  clicks: CursorRays,
  links: Hyperlink,
  retention: Calendar6,
  sales: InvoiceDollar,
  domains: Globe,
  users: Users2,
  analytics: ChartLine,
  ai: Sparkle3,
  advanced: Gear3,
  folders: Folder,
  dotlink: Gift,
  deeplinks: MarketingTarget,
  events: Bolt,
  webhooks: Webhook,
  partners: ConnectedDots4,
  payouts: CreditCard,
  roles: UsersSettings,
  slack: Slack,
  tests: Flask,
  whitelabel: SquareLayoutGrid5,
  email: PaperPlane,
  volume: PercentageArrowDown,
  sso: ShieldKeyhole,
  sla: License,
  logs: Versions2,
  success: UserCrown,
};
