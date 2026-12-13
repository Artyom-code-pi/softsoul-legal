// HeyCatch analytics for softsoul.app (https://heycatch.ai/agents.md).
// IP collection is off: see "Website analytics" in privacy.md.
import { analytics } from 'https://esm.sh/@heycatch/sdk@0.8.6';

analytics.init({
  projectKey: 'hck_pk_Ro83bhe8WLUZ41afmwMe-9ecZwVOssWc',
  site: 'landing',
  requestBatching: false,
  collectIp: false,
  install: { agent: 'claude-code' },
});
