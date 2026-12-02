/* ERBELLO page defaults (about / privacy / terms).
 * Shared by the browser (window.ERBELLO_PAGE_DEFAULTS) and server.js (require),
 * so that server-rendered /privacy and /terms show the same full text as the app.
 * Content saved from the admin page editor always takes priority over these defaults.
 */
(function (root) {
  'use strict';
  const PAGE_CONTENT_DEFAULTS = {
  ko: {
    about: {
      eyebrow:'ABOUT',
      title:'ERBELLO의 프로젝트 갤러리',
      body:`이곳은 ERBELLO라는 활동명으로 만들고 있는 작은 웹 프로젝트들을 모아둔 개인 갤러리입니다. 완성된 HTML 페이지, React/JSX 아티팩트, 미니 게임, 생활형 도구, 디자인 관련 페이지처럼 직접 열어보고 사용할 수 있는 작업물을 하나씩 정리하고 있습니다.

전문 개발자의 공식 포트폴리오라기보다는, 혼자 배우고 만들면서 쌓아가는 개인 저장소에 더 가깝습니다. 아직 부족하거나 어색한 부분도 많지만, 떠오른 아이디어를 실제로 눌러보고 실행할 수 있는 형태로 남겨두고 싶어서 이 공간을 만들었습니다.

방문해주신 분들이 필요한 도구를 발견하거나, 잠깐 즐길 수 있는 작은 페이지를 찾아보거나, “이런 식으로도 웹 프로젝트를 만들 수 있구나” 하고 가볍게 구경해주시면 좋겠습니다. 모든 프로젝트가 완벽하진 않지만, 천천히 고치고 다듬으면서 조금씩 업데이트해보려 합니다. 모두 잘 부탁드려요!!`,
      infoTitle:'ABOUT.INFO',
      blocks:[
        {title:'프로젝트란?', text:`이곳에 올라오는 프로젝트들은 AI의 도움을 받아 혼자 독학하며 제작하고 있는 개인 작업물입니다. 처음부터 전문적인 개발 지식을 갖추고 시작한 것은 아니라서, 기능이나 구조가 완벽하지 않을 수도 있고, 어떤 부분은 실험적인 형태로 남아 있을 수도 있습니다.

그래도 단순히 아이디어로만 두지 않고, 실제로 열어보고 사용할 수 있는 웹페이지 형태로 만들어보는 것을 목표로 하고 있습니다. 어떤 프로젝트는 생활에 도움이 되는 도구이고, 어떤 프로젝트는 짧게 즐길 수 있는 게임이며, 어떤 프로젝트는 디자인이나 기록을 위한 작은 실험에 가깝습니다.

부족함과 어색함이 있더라도, 누군가에게 작게나마 도움이 되거나 재미있는 구경거리가 되었으면 좋겠습니다. 이 갤러리는 완성된 결과물만 모아두는 곳이라기보다, 배우고 만들고 고쳐나가는 과정을 함께 담아두는 공간입니다.`},
        {title:'활동명 ERBELLO', text:`ERBELLO는 제가 개인 작업과 활동에서 사용하고 있는 활동명입니다. 처음에는 네이버 블로그를 통해 여러 기록과 작업을 남기기 시작했고, 지금은 주로 Twitter에서 그림, 아이디어, 작은 제작물들을 공유하며 활동하고 있습니다.

그림이나 음악처럼 직접 표현하는 작업을 좋아하고, 최근에는 HTML 페이지나 간단한 웹앱처럼 사용자가 직접 눌러보고 체험할 수 있는 형태의 작업에도 관심을 두고 있습니다. 아직 개발은 천천히 배우는 중이라 완벽한 기술적 완성보다는, 제가 직접 써보고 싶거나 누군가에게 도움이 될 만한 작은 기능을 만들어보는 데 집중하고 있습니다.

이 사이트는 그런 과정에서 생긴 결과물들을 정리해두는 공간입니다. ERBELLO라는 이름으로 만든 여러 작업들을 한곳에 모아두고, 필요할 때 다시 꺼내보고, 방문자분들도 편하게 둘러볼 수 있도록 운영하고 있습니다.`},
        {title:'활동 계획', text:`새로운 작업물이 생기면 이 갤러리에 천천히 추가할 예정입니다. 생활에 도움이 되는 작은 도구, 짧게 즐길 수 있는 미니 게임, 디자인이나 기록에 쓸 수 있는 페이지처럼 부담 없이 열어볼 수 있는 프로젝트를 중심으로 만들어보려 합니다.

정교하고 어려운 서비스를 한 번에 만들기는 어렵지만, 작은 기능이라도 실제로 사용할 수 있는 형태로 완성해보는 것을 목표로 하고 있습니다. 이미 올린 프로젝트도 그대로 두기보다는, 필요할 때 설명을 보충하거나 디자인을 고치고, 기능을 조금씩 개선할 생각입니다.

이 갤러리는 ERBELLO의 작업물을 보여주는 공간이면서, 동시에 제가 배우고 시도한 것들을 남겨두는 기록이기도 합니다. 가볍게 만든 프로젝트라도 누군가에게 도움이 될 수 있다면 좋겠고, 앞으로도 천천히 새로운 작업을 추가해보겠습니다.`}
      ]
    },
    privacy: {
      eyebrow:'개인정보',
      title:'개인정보처리방침',
      body:`이 사이트는 ERBELLO라는 활동명으로 운영하는 개인 프로젝트 갤러리입니다. 방문자가 공개된 프로젝트를 둘러보고, 상세 페이지를 확인하고, 일부 도구나 게임을 실행해볼 수 있도록 구성되어 있습니다.

이 사이트는 회원가입을 요구하지 않으며, 일반 방문자가 프로젝트를 구경하는 과정에서 이름, 주소, 전화번호와 같은 직접적인 개인정보를 의도적으로 요청하지 않습니다. 다만 사이트 운영, 보안 확인, 프로젝트 조회수 기록, 오류 확인, 광고 제공과 같은 기본 기능을 위해 일부 기술적 정보가 사용될 수 있습니다.

수집되거나 사용될 수 있는 정보는 사이트를 안정적으로 운영하고, 프로젝트를 개선하며, 필요한 경우 광고와 통계 기능을 제공하기 위한 범위로 제한됩니다. ERBELLO는 방문자의 정보를 불필요하게 수집하거나 판매하는 것을 목적으로 하지 않습니다.`,
      infoTitle:'PRIVACY.INFO',
      blocks:[
        {title:'수집하는 정보', text:`이 사이트에서 사용될 수 있는 정보는 기본적인 사이트 운영에 필요한 정보로 제한됩니다. 예를 들어 방문한 페이지, 프로젝트 조회수, 오류 발생 여부, 브라우저나 기기 환경처럼 사이트가 정상적으로 작동하는지 확인하기 위한 정보가 포함될 수 있습니다.

관리자가 프로젝트를 추가하거나 수정할 때 입력한 제목, 설명, 태그, 이미지, 코드, 연락처 링크 등은 사이트 운영을 위해 저장됩니다. 이 정보들은 프로젝트 카드, 상세 페이지, 연락처 페이지 등에서 표시될 수 있습니다.

일반 방문자는 별도의 계정을 만들지 않고 사이트를 이용할 수 있습니다. 다만 프로젝트 이용 중 개인정보, 비밀번호, 결제 정보, 주민등록번호처럼 민감한 정보를 입력하는 것은 권장하지 않습니다. 외부 링크를 통해 다른 서비스로 이동하는 경우에는 해당 외부 서비스의 개인정보처리방침이 적용될 수 있습니다.`},
        {title:'광고와 쿠키', text:`이 사이트는 운영을 위해 Google AdSense와 같은 광고 서비스를 사용할 수 있습니다. 광고가 표시되는 경우, Google 또는 제3자 광고 제공업체가 쿠키를 사용하여 광고를 제공하거나 광고 성과를 측정하거나 부정 클릭을 방지할 수 있습니다.

쿠키는 방문자의 브라우저에 저장되는 작은 정보이며, 광고 제공, 통계 분석, 중복 광고 방지, 보안 확인 등에 사용될 수 있습니다. 방문자는 브라우저 설정을 통해 쿠키 저장을 제한하거나 삭제할 수 있으며, Google의 광고 설정을 통해 맞춤형 광고와 관련된 설정을 관리할 수 있습니다.

Google을 비롯한 제3자 광고 제공업체는 쿠키를 사용해 방문자가 이 사이트나 다른 웹사이트를 방문한 기록을 바탕으로 광고를 게재할 수 있습니다. Google은 광고 쿠키를 사용하여 이 사이트 및 인터넷의 다른 사이트 방문 기록을 기반으로 맞춤 광고를 제공할 수 있습니다.

맞춤 광고를 원하지 않으면 Google 광고 설정(https://adssettings.google.com)에서 해제할 수 있고, 제3자 업체의 맞춤 광고 쿠키는 www.aboutads.info/choices 에서 해제할 수 있습니다. Google이 광고에서 데이터를 사용하는 방식은 https://policies.google.com/technologies/ads 에서 확인할 수 있습니다.

광고는 사이트 이용을 과도하게 방해하지 않도록 조정하려고 합니다. 프로젝트 실행 화면, 관리자 화면, 비밀 프로젝트 잠금 화면처럼 광고가 적절하지 않은 영역에는 광고를 제한하는 방향으로 운영합니다.`},
        {title:'보관 및 삭제', text:`사이트 운영을 위해 저장된 정보는 필요한 기간 동안 보관될 수 있습니다. 프로젝트 데이터, 조회수, 페이지 문구, 연락처 링크 등은 사이트 운영자가 직접 수정하거나 삭제할 때까지 유지될 수 있습니다.

불필요한 정보는 운영 과정에서 정리하거나 삭제할 수 있습니다. 사이트 구조 변경, 프로젝트 삭제, 서비스 이전, 저장 공간 관리 등의 이유로 일부 정보가 수정되거나 제거될 수도 있습니다.

방문자가 외부 링크를 통해 문의하거나 다른 서비스로 이동한 경우, 해당 외부 서비스에서 처리되는 정보는 이 사이트가 직접 관리하지 않습니다. 개인정보와 관련된 문의나 삭제 요청이 필요한 경우, 연락처 페이지에 등록된 링크를 통해 문의할 수 있습니다.`},
        {title:'문의', text:`개인정보처리방침과 관련하여 궁금한 점이 있거나, 사이트 이용 중 개인정보 관련 문의가 필요한 경우 연락처 페이지에 등록된 링크를 통해 문의할 수 있습니다.

이 사이트는 개인이 운영하는 프로젝트 갤러리이므로, 가능한 범위 안에서 문의 내용을 확인하고 필요한 조치를 하겠습니다. 단, 외부 서비스로 이동한 뒤 발생하는 정보 처리나 광고 플랫폼에서 자체적으로 처리하는 데이터는 해당 서비스의 정책을 따릅니다.

본 개인정보처리방침은 사이트 운영 방식, 광고 설정, 기능 변경에 따라 수정될 수 있습니다. 변경 사항이 생기면 이 페이지의 내용을 업데이트하는 방식으로 안내합니다.`}
      ]
    },
    terms: {
      eyebrow:'TERMS',
      title:'이용약관',
      body:`이 사이트는 ERBELLO라는 활동명으로 제작한 개인 프로젝트들을 정리하고 공유하기 위한 갤러리입니다. 방문자는 공개된 프로젝트를 둘러보고, 각 프로젝트의 상세 페이지와 실행 페이지를 이용할 수 있습니다.

이곳에 올라온 프로젝트들은 전문 서비스나 상업용 도구라기보다는, 개인 학습과 실험, 기록을 목적으로 제작된 작업물입니다. 일부 기능은 테스트 성격이 강할 수 있으며, 사용 환경에 따라 정상적으로 작동하지 않거나 화면 표시가 달라질 수 있습니다.

이 사이트를 이용하는 경우, 아래 안내 사항에 동의한 것으로 봅니다. 사이트의 구조, 기능, 프로젝트 목록, 링크, 정책 문구는 운영 상황에 따라 수정되거나 삭제될 수 있습니다.`,
      infoTitle:'TERMS.INFO',
      blocks:[
        {title:'개인 프로젝트 갤러리', text:`이 사이트는 완성된 HTML 페이지, React/JSX 아티팩트, 작은 게임과 도구를 정리해두는 개인 프로젝트 갤러리입니다. 각 프로젝트는 학습, 실험, 개인 사용, 공유를 목적으로 만들어졌으며, 모든 프로젝트가 전문적인 품질이나 완전한 안정성을 보장하는 것은 아닙니다.

방문자는 공개된 프로젝트를 직접 실행해볼 수 있지만, 중요한 업무나 민감한 정보 처리를 목적으로 사용하는 것은 권장하지 않습니다. 계산기, 변환기, 생성기 등의 도구는 참고용으로 제공되며, 결과의 정확성이나 특정 목적에 대한 적합성을 보장하지 않습니다.

비밀 프로젝트나 임시저장 프로젝트는 운영자의 설정에 따라 접근이 제한될 수 있습니다. 공개 상태, 프로젝트 구성, 링크, 설명 문구는 운영자의 판단에 따라 변경될 수 있습니다.`},
        {title:'콘텐츠 이용', text:`이 사이트에 등록된 프로젝트, 설명, 이미지, 디자인, 코드 구성 등은 별도의 표시가 없는 한 ERBELLO라는 활동명으로 운영자가 제작하거나 정리한 작업물입니다. 방문자는 사이트를 열람하고 개인적인 용도로 이용할 수 있지만, 무단 복제, 재배포, 상업적 이용, 출처를 지운 재게시 등은 권장하지 않습니다.

일부 프로젝트는 팬메이드, 비공식 도구, 개인 실험물의 성격을 가질 수 있습니다. 특정 게임, 캐릭터, 서비스, 브랜드를 참고하는 프로젝트가 있더라도 공식 서비스나 권리자와 직접적인 관련이 있음을 의미하지 않습니다.

외부 저작권, 상표권, 초상권 등 권리 문제가 우려되는 경우 연락처 페이지를 통해 문의할 수 있으며, 확인 후 가능한 범위에서 필요한 조치를 검토하겠습니다.`},
        {title:'사용자 주의사항', text:`방문자는 이 사이트의 프로젝트를 이용할 때 불법적인 목적, 타인의 권리를 침해하는 목적, 서비스에 과도한 부담을 주는 방식으로 이용해서는 안 됩니다. 프로젝트 실행 화면에 개인정보, 비밀번호, 결제 정보, 민감한 파일 등을 입력하는 것은 권장하지 않습니다.

일부 프로젝트는 브라우저 안에서 작동하는 미니 도구이므로, 사용자의 기기 환경, 브라우저 버전, 네트워크 상태에 따라 결과가 달라질 수 있습니다. 파일 변환, 코드 생성, 계산 기능 등을 사용할 때는 중요한 결과를 반드시 다시 확인하는 것이 좋습니다.

사이트 이용 중 외부 링크로 이동하는 경우, 해당 외부 사이트의 약관과 개인정보처리방침이 적용됩니다. 외부 사이트에서 발생하는 문제는 해당 서비스의 운영 정책을 따릅니다.`},
        {title:'책임의 제한', text:`이 사이트는 개인이 운영하는 프로젝트 갤러리이며, 사이트와 프로젝트는 가능한 범위에서 안정적으로 제공하려고 노력합니다. 다만 모든 기능이 항상 오류 없이 작동하거나, 모든 환경에서 동일하게 보이거나, 특정 목적에 완전히 적합하다는 점을 보장하지는 않습니다.

프로젝트 이용으로 인해 발생할 수 있는 데이터 손실, 계산 오류, 변환 결과 오류, 외부 링크 이용 문제, 사용자의 입력 실수 등에 대해서는 운영자가 모든 책임을 부담하기 어렵습니다. 중요한 작업이나 민감한 정보와 관련된 경우, 반드시 별도의 검토와 백업을 권장합니다.

사이트는 예고 없이 수정, 중단, 이전, 삭제될 수 있으며, 프로젝트별 공개 상태도 운영자의 판단에 따라 변경될 수 있습니다.`},
        {title:'광고와 외부 서비스', text:`이 사이트는 운영을 위해 Google AdSense와 같은 광고 서비스를 사용할 수 있습니다. 광고는 사이트 운영 비용을 보조하기 위한 목적으로 표시될 수 있으며, 광고의 내용과 연결되는 외부 사이트는 이 사이트가 직접 관리하지 않습니다.

방문자가 광고나 외부 링크를 클릭하여 다른 사이트로 이동하는 경우, 해당 사이트의 정책과 약관이 적용됩니다. 이 사이트는 외부 사이트의 콘텐츠, 상품, 서비스, 개인정보 처리 방식에 대해 직접적인 책임을 지지 않습니다.

광고가 사이트 이용을 과도하게 방해하지 않도록 위치와 노출 방식을 조정하려고 하며, 프로젝트 실행 화면이나 관리자 화면처럼 적절하지 않은 영역에는 광고를 제한하는 방향으로 운영합니다.`},
        {title:'서비스 변경', text:`이 사이트의 구조, 프로젝트 목록, 링크, 디자인, 기능, 정책 문구는 운영 상황에 따라 수정되거나 삭제될 수 있습니다. 새로운 프로젝트가 추가될 수도 있고, 기존 프로젝트가 비공개 또는 임시저장 상태로 변경될 수도 있습니다.

사이트 개선, 보안 문제, 저장 공간 관리, 외부 서비스 정책 변경, 광고 정책 대응 등의 이유로 일부 기능이 달라질 수 있습니다. 변경 사항은 사이트에 반영되는 방식으로 안내되며, 필요한 경우 관련 페이지의 내용을 수정할 수 있습니다.

이용자는 사이트를 계속 이용함으로써 변경된 내용에 동의한 것으로 볼 수 있습니다. 중요한 변경이 있을 경우 가능한 범위에서 페이지 내용을 업데이트해 안내하겠습니다.`}
      ]
    }
  },
  en: {
    about: {
      eyebrow:'ABOUT',
      title:"ERBELLO's Project Gallery",
      body:`This is a personal gallery that collects small web projects I make under the activity name ERBELLO. It organizes works that visitors can open and use directly, including completed HTML pages, React/JSX artifacts, mini games, everyday tools, and design-related pages.

Rather than an official portfolio by a professional developer, it is closer to a personal archive built while learning and making things on my own. Some parts may still be rough or awkward, but I created this space because I wanted to keep ideas in a form that can actually be opened, clicked, and run.

I hope visitors can find a useful tool, enjoy a small page for a moment, or casually see that web projects can be made in many different ways. Not every project is perfect, but I plan to keep fixing, polishing, and updating them little by little.`,
      infoTitle:'ABOUT.INFO',
      blocks:[
        {title:'What are these projects?', text:`The projects posted here are personal works I make while studying on my own with help from AI. I did not begin with professional development knowledge, so some features or structures may not be perfect, and some parts may remain experimental.

Even so, my goal is to turn ideas into web pages that can actually be opened and used, rather than leaving them only as ideas. Some projects are practical everyday tools, some are short games, and some are small experiments for design or records.

Even with rough edges, I hope they can be useful to someone in a small way or become something fun to look around. This gallery is not only a place for finished results, but also a space that keeps the process of learning, making, and improving.`},
        {title:'The activity name ERBELLO', text:`ERBELLO is the activity name I use for personal work and creative activity. I first started leaving records and work through a Naver blog, and now I mainly share drawings, ideas, and small creations on Twitter.

I like expressive work such as drawing and music, and recently I have also become interested in HTML pages and simple web apps that people can click, try, and experience directly. I am still learning development slowly, so instead of aiming for perfect technical completion, I focus on making small features that I personally want to use or that may help someone else.

This site is a place to organize the results that come from that process. It gathers works made under the name ERBELLO in one place, so I can revisit them when needed and visitors can browse them comfortably.`},
        {title:'Plans', text:`When new work is created, I plan to add it to this gallery gradually. I want to focus on projects that are easy to open without pressure, such as small everyday tools, short mini games, and pages for design or records.

It is hard to build a polished and complex service all at once, but my goal is to finish even small features in a form that can actually be used. For existing projects, I plan to add explanations, adjust designs, and improve functions little by little instead of leaving them as they are.

This gallery shows ERBELLO's work, and it is also a record of what I have learned and tried. Even a light project can be helpful to someone, so I will keep adding new work slowly.`}
      ]
    },
    privacy: {
      eyebrow:'PRIVACY',
      title:'Privacy Policy',
      body:`This site is a personal project gallery operated under the activity name ERBELLO. It is designed so visitors can browse public projects, read detail pages, and run some tools or games.

This site does not require membership, and it does not intentionally ask general visitors for direct personal information such as names, addresses, or phone numbers while they browse projects. However, some technical information may be used for basic functions such as site operation, security checks, project view counts, error checks, and advertising.

Any information that may be collected or used is limited to what is needed to operate the site reliably, improve projects, and provide advertising or analytics when necessary. ERBELLO does not operate this site for the purpose of unnecessarily collecting or selling visitor information.`,
      infoTitle:'PRIVACY.INFO',
      blocks:[
        {title:'Information used', text:`Information used on this site is limited to what is needed for basic site operation. This may include visited pages, project view counts, error status, browser or device environment, and similar information used to confirm that the site works properly.

When the owner adds or edits projects, titles, descriptions, tags, images, code, and contact links may be stored for site operation. These items may appear on project cards, detail pages, contact pages, and related areas.

General visitors can use the site without creating an account. However, entering sensitive information such as personal data, passwords, payment information, or national identification numbers while using projects is not recommended. If you move to another service through an external link, that external service's privacy policy applies.`},
        {title:'Ads and cookies', text:`This site may use advertising services such as Google AdSense for operation. When ads are displayed, Google or third-party ad providers may use cookies to serve ads, measure ad performance, or prevent invalid clicks.

Cookies are small pieces of information stored in a visitor's browser. They may be used for ad delivery, analytics, duplicate ad prevention, and security checks. Visitors can restrict or delete cookies through browser settings, and they can manage personalized ad settings through Google's ad settings.

Third-party vendors, including Google, use cookies to serve ads based on a visitor's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads based on visits to this site and/or other sites on the Internet.

Visitors may opt out of personalized advertising in Google Ads Settings (https://adssettings.google.com), and may opt out of some third-party vendors' cookies at www.aboutads.info/choices. Learn how Google uses data in ads at https://policies.google.com/technologies/ads.

I try to adjust ads so they do not excessively interfere with site use. Ads are restricted in areas where they are not appropriate, such as project run screens, owner screens, and private project lock screens.`},
        {title:'Retention and deletion', text:`Information stored for site operation may be kept for as long as needed. Project data, view counts, page text, contact links, and similar information may remain until the site owner edits or deletes them.

Unnecessary information may be organized or deleted during operation. Some information may also be changed or removed due to site structure changes, project deletion, service migration, or storage management.

If a visitor contacts through an external link or moves to another service, information processed by that external service is not directly managed by this site. For privacy questions or deletion requests, please use the links registered on the contact page.`},
        {title:'Contact', text:`If you have questions about this Privacy Policy or need to ask about privacy while using the site, you can contact me through the links on the contact page.

Because this site is a personally operated project gallery, I will review inquiries and take necessary action within a reasonable scope. However, data processed after moving to an external service, or data handled independently by an advertising platform, follows that service's own policy.

This Privacy Policy may be updated according to changes in site operation, ad settings, or features. When changes are made, they will be reflected by updating this page.`}
      ]
    },
    terms: {
      eyebrow:'TERMS',
      title:'Terms of Use',
      body:`This site is a gallery for organizing and sharing personal projects made under the activity name ERBELLO. Visitors can browse public projects and use each project's detail page and run page.

The projects posted here are created for personal learning, experiments, and records rather than as professional services or commercial tools. Some features may be strongly experimental, and they may not work normally or may appear differently depending on the user's environment.

By using this site, you are considered to agree to the guidance below. The site structure, features, project list, links, and policy text may be changed or deleted depending on operation needs.`,
      infoTitle:'TERMS.INFO',
      blocks:[
        {title:'Personal project gallery', text:`This site is a personal project gallery that organizes completed HTML pages, React/JSX artifacts, small games, and tools. Each project is made for learning, experimentation, personal use, and sharing, and not every project guarantees professional quality or complete stability.

Visitors can run public projects directly, but using them for important work or sensitive information processing is not recommended. Tools such as calculators, converters, and generators are provided for reference, and their accuracy or fitness for a particular purpose is not guaranteed.

Private projects and draft projects may have access restricted according to the owner's settings. Visibility status, project structure, links, and descriptions may change at the owner's discretion.`},
        {title:'Content use', text:`Projects, descriptions, images, designs, code structures, and other content registered on this site are, unless otherwise stated, works created or organized by the operator under the activity name ERBELLO. Visitors may browse the site and use it for personal purposes, but unauthorized copying, redistribution, commercial use, and reposting without attribution are not recommended.

Some projects may be fan-made, unofficial tools, or personal experiments. Even if a project references a certain game, character, service, or brand, this does not mean it is directly related to the official service or rights holder.

If there are concerns about copyright, trademarks, portrait rights, or other external rights, you can contact me through the contact page. I will review the matter and consider necessary action within a reasonable scope.`},
        {title:'Visitor precautions', text:`Visitors must not use this site's projects for illegal purposes, to infringe on others' rights, or in ways that place excessive burden on the service. Entering personal information, passwords, payment information, or sensitive files into project run screens is not recommended.

Some projects are mini tools that run in the browser, so results may vary depending on the user's device environment, browser version, and network condition. When using file conversion, code generation, calculation, or similar features, important results should always be checked again.

If you move to an external link while using the site, the terms and privacy policy of that external site apply. Problems that occur on external sites follow the policies of those services.`},
        {title:'Limitation of responsibility', text:`This site is a personally operated project gallery, and I try to provide the site and projects as reliably as possible within a reasonable scope. However, I do not guarantee that every function will always work without errors, look the same in every environment, or be fully suitable for a specific purpose.

The operator cannot take full responsibility for every issue that may arise from project use, such as data loss, calculation errors, conversion result errors, problems with external links, or user input mistakes. For important work or sensitive information, separate review and backup are recommended.

The site may be changed, suspended, moved, or deleted without prior notice, and project visibility may also be changed at the owner's discretion.`},
        {title:'Ads and external services', text:`This site may use advertising services such as Google AdSense for operation. Ads may be shown to help support site operation costs, and the external sites linked from ads are not directly managed by this site.

When visitors click ads or external links and move to another site, that site's policies and terms apply. This site is not directly responsible for the content, products, services, or privacy practices of external sites.

I try to adjust ad placement and display so they do not excessively interfere with site use, and I restrict ads in areas where they are not appropriate, such as project run screens and owner screens.`},
        {title:'Service changes', text:`The site structure, project list, links, design, features, and policy text may be changed or deleted depending on operation needs. New projects may be added, and existing projects may be changed to private or draft status.

Some features may change due to site improvements, security issues, storage management, external service policy changes, or advertising policy response. Changes are reflected on the site, and related pages may be updated when necessary.

By continuing to use the site, visitors are considered to agree to the changed content. If important changes are made, I will update the related page content within a reasonable scope.`}
      ]
    }
  },
  ja: {
    about: {
      eyebrow:'ABOUT',
      title:'ERBELLOのプロジェクトギャラリー',
      body:`ここは、ERBELLOという活動名で制作している小さなWebプロジェクトをまとめた個人ギャラリーです。完成したHTMLページ、React/JSXアーティファクト、ミニゲーム、生活に使える小さなツール、デザイン関連ページなど、実際に開いて使える作品を一つずつ整理しています。

専門開発者の公式ポートフォリオというよりは、一人で学びながら作ってきたものを積み重ねていく個人アーカイブに近い場所です。まだ足りない部分やぎこちない部分もありますが、思いついたアイデアを実際に押して動かせる形で残したくて、この空間を作りました。

訪問してくださった方が必要なツールを見つけたり、少しだけ楽しめる小さなページを見つけたり、「こういう形でもWebプロジェクトを作れるんだ」と気軽に眺めてもらえたら嬉しいです。すべてのプロジェクトが完璧ではありませんが、少しずつ直し、整え、更新していくつもりです。どうぞよろしくお願いします!!`,
      infoTitle:'ABOUT.INFO',
      blocks:[
        {title:'プロジェクトとは？', text:`ここに掲載されるプロジェクトは、AIの助けを借りながら独学で制作している個人作品です。最初から専門的な開発知識を持って始めたわけではないため、機能や構造が完璧ではない場合があり、実験的な形のまま残っている部分もあります。

それでも、アイデアだけで終わらせず、実際に開いて使えるWebページの形にしてみることを目標にしています。あるプロジェクトは生活に役立つツールであり、あるプロジェクトは短く遊べるゲームであり、またあるプロジェクトはデザインや記録のための小さな実験に近いものです。

足りない部分やぎこちなさがあっても、誰かに少しでも役立ったり、楽しい見どころになったりすれば嬉しいです。このギャラリーは完成した成果物だけを集める場所ではなく、学び、作り、直していく過程も一緒に残しておく空間です。`},
        {title:'活動名 ERBELLO', text:`ERBELLOは、私が個人制作や活動で使っている活動名です。最初はNaverブログでさまざまな記録や制作物を残し始め、現在は主にTwitterでイラスト、アイデア、小さな制作物を共有しながら活動しています。

絵や音楽のように自分で表現する作業が好きで、最近はHTMLページや簡単なWebアプリのように、ユーザーが直接クリックして体験できる形の制作にも関心を持っています。開発はまだゆっくり学んでいる途中なので、完璧な技術的完成度よりも、自分が使ってみたいものや誰かの役に立つかもしれない小さな機能を作ることに集中しています。

このサイトは、その過程で生まれた成果物を整理しておく場所です。ERBELLOという名前で作ったさまざまな作品を一か所にまとめ、必要なときにまた見返せるようにし、訪問者の方にも気軽に見てもらえるように運営しています。`},
        {title:'活動計画', text:`新しい作品ができたら、このギャラリーに少しずつ追加していく予定です。生活に役立つ小さなツール、短く楽しめるミニゲーム、デザインや記録に使えるページなど、気軽に開けるプロジェクトを中心に作っていきたいと思っています。

精密で難しいサービスを一度に作るのは簡単ではありませんが、小さな機能でも実際に使える形で完成させることを目標にしています。すでに公開しているプロジェクトもそのままにせず、必要に応じて説明を補足したり、デザインを直したり、機能を少しずつ改善していくつもりです。

このギャラリーはERBELLOの作品を見せる場所であると同時に、私が学び、試してきたことを残す記録でもあります。軽く作ったプロジェクトでも誰かの役に立てたら嬉しいですし、これからもゆっくり新しい作品を追加していきます。`}
      ]
    },
    privacy: {
      eyebrow:'PRIVACY',
      title:'プライバシーポリシー',
      body:`このサイトは、ERBELLOという活動名で運営している個人プロジェクトギャラリーです。訪問者が公開プロジェクトを閲覧し、詳細ページを確認し、一部のツールやゲームを実行できるように構成されています。

このサイトは会員登録を求めず、一般の訪問者がプロジェクトを見る過程で、氏名、住所、電話番号のような直接的な個人情報を意図的に求めることはありません。ただし、サイト運営、セキュリティ確認、プロジェクト閲覧数の記録、エラー確認、広告提供などの基本機能のために、一部の技術的情報が使用される場合があります。

収集または使用される可能性のある情報は、サイトを安定して運営し、プロジェクトを改善し、必要に応じて広告や統計機能を提供するための範囲に限られます。ERBELLOは、訪問者の情報を不要に収集したり販売したりすることを目的としていません。`,
      infoTitle:'PRIVACY.INFO',
      blocks:[
        {title:'使用される情報', text:`このサイトで使用される可能性のある情報は、基本的なサイト運営に必要な情報に限られます。たとえば、訪問したページ、プロジェクトの閲覧数、エラー発生の有無、ブラウザや端末環境など、サイトが正常に動作しているか確認するための情報が含まれる場合があります。

管理者がプロジェクトを追加または編集するときに入力したタイトル、説明、タグ、画像、コード、連絡先リンクなどは、サイト運営のために保存されます。これらの情報は、プロジェクトカード、詳細ページ、連絡先ページなどに表示される場合があります。

一般の訪問者は、別途アカウントを作成せずにサイトを利用できます。ただし、プロジェクト利用中に個人情報、パスワード、決済情報、身分証番号のような機密情報を入力することは推奨しません。外部リンクを通じて別のサービスへ移動した場合は、その外部サービスのプライバシーポリシーが適用されます。`},
        {title:'広告とCookie', text:`このサイトは運営のためにGoogle AdSenseなどの広告サービスを使用する場合があります。広告が表示される場合、Googleまたは第三者の広告提供者が、広告配信、広告成果の測定、不正クリック防止のためにCookieを使用することがあります。

Cookieは訪問者のブラウザに保存される小さな情報であり、広告配信、統計分析、重複広告の防止、セキュリティ確認などに使用される場合があります。訪問者はブラウザ設定からCookieの保存を制限または削除でき、Googleの広告設定からパーソナライズ広告に関する設定を管理できます。

Googleを含む第三者配信事業者は、Cookieを使用して、このサイトや他のサイトへの過去のアクセス情報に基づいて広告を配信することがあります。パーソナライズ広告は Google 広告設定（https://adssettings.google.com）で無効にでき、一部の第三者配信事業者のCookieは www.aboutads.info/choices で無効にできます。詳しくは https://policies.google.com/technologies/ads をご覧ください。

広告はサイト利用を過度に妨げないように調整するよう努めます。プロジェクト実行画面、管理者画面、非公開プロジェクトのロック画面のように広告が適切でない領域では、広告を制限する方針で運営します。`},
        {title:'保管と削除', text:`サイト運営のために保存された情報は、必要な期間保管される場合があります。プロジェクトデータ、閲覧数、ページ文言、連絡先リンクなどは、サイト運営者が直接編集または削除するまで維持される場合があります。

不要な情報は運営過程で整理または削除されることがあります。サイト構造の変更、プロジェクト削除、サービス移転、保存容量管理などの理由により、一部の情報が変更または削除される場合もあります。

訪問者が外部リンクを通じて問い合わせをしたり、別のサービスへ移動した場合、その外部サービスで処理される情報はこのサイトが直接管理しません。個人情報に関する問い合わせや削除依頼が必要な場合は、連絡先ページに登録されたリンクから問い合わせることができます。`},
        {title:'お問い合わせ', text:`プライバシーポリシーに関して気になる点がある場合や、サイト利用中に個人情報に関する問い合わせが必要な場合は、連絡先ページに登録されたリンクから問い合わせることができます。

このサイトは個人が運営するプロジェクトギャラリーであるため、可能な範囲で問い合わせ内容を確認し、必要な対応を行います。ただし、外部サービスへ移動した後に発生する情報処理や、広告プラットフォームが独自に処理するデータについては、そのサービスのポリシーに従います。

本プライバシーポリシーは、サイトの運営方式、広告設定、機能変更に応じて修正される場合があります。変更がある場合は、このページの内容を更新する形で案内します。`}
      ]
    },
    terms: {
      eyebrow:'TERMS',
      title:'利用規約',
      body:`このサイトは、ERBELLOという活動名で制作した個人プロジェクトを整理し共有するためのギャラリーです。訪問者は公開されたプロジェクトを閲覧し、各プロジェクトの詳細ページと実行ページを利用できます。

ここに掲載されているプロジェクトは、専門サービスや商用ツールというよりも、個人の学習、実験、記録を目的として制作されたものです。一部の機能はテスト的な性格が強い場合があり、利用環境によって正常に動作しなかったり、画面表示が異なったりすることがあります。

このサイトを利用する場合、以下の案内事項に同意したものとみなします。サイトの構造、機能、プロジェクト一覧、リンク、ポリシー文言は、運営状況に応じて修正または削除される場合があります。`,
      infoTitle:'TERMS.INFO',
      blocks:[
        {title:'個人プロジェクトギャラリー', text:`このサイトは、完成したHTMLページ、React/JSXアーティファクト、小さなゲームやツールを整理しておく個人プロジェクトギャラリーです。各プロジェクトは学習、実験、個人利用、共有を目的として作られており、すべてのプロジェクトが専門的な品質や完全な安定性を保証するものではありません。

訪問者は公開されたプロジェクトを直接実行できますが、重要な業務や機密情報の処理を目的として使用することは推奨しません。計算機、変換機、生成機などのツールは参考用として提供され、結果の正確性や特定目的への適合性を保証しません。

非公開プロジェクトや下書きプロジェクトは、運営者の設定によりアクセスが制限される場合があります。公開状態、プロジェクト構成、リンク、説明文は、運営者の判断により変更されることがあります。`},
        {title:'コンテンツ利用', text:`このサイトに登録されたプロジェクト、説明、画像、デザイン、コード構成などは、別途表示がない限り、ERBELLOという活動名で運営者が制作または整理したものです。訪問者はサイトを閲覧し個人的な用途で利用できますが、無断複製、再配布、商用利用、出典を消した再投稿などは推奨しません。

一部のプロジェクトは、ファンメイド、非公式ツール、個人実験物の性格を持つ場合があります。特定のゲーム、キャラクター、サービス、ブランドを参考にするプロジェクトがあっても、公式サービスや権利者と直接関係があることを意味しません。

外部の著作権、商標権、肖像権などの権利問題が懸念される場合は、連絡先ページから問い合わせることができます。確認後、可能な範囲で必要な対応を検討します。`},
        {title:'利用上の注意', text:`訪問者は、このサイトのプロジェクトを違法な目的、他者の権利を侵害する目的、またはサービスに過度な負荷をかける方法で利用してはいけません。プロジェクト実行画面に個人情報、パスワード、決済情報、機密ファイルなどを入力することは推奨しません。

一部のプロジェクトはブラウザ内で動作するミニツールであるため、利用者の端末環境、ブラウザバージョン、ネットワーク状態により結果が異なる場合があります。ファイル変換、コード生成、計算機能などを使用する際は、重要な結果を必ず再確認することをおすすめします。

サイト利用中に外部リンクへ移動する場合、その外部サイトの規約とプライバシーポリシーが適用されます。外部サイトで発生する問題は、そのサービスの運営方針に従います。`},
        {title:'責任の制限', text:`このサイトは個人が運営するプロジェクトギャラリーであり、サイトとプロジェクトを可能な範囲で安定して提供するよう努めます。ただし、すべての機能が常にエラーなく動作すること、すべての環境で同じように表示されること、特定の目的に完全に適していることを保証するものではありません。

プロジェクト利用により発生する可能性のあるデータ損失、計算ミス、変換結果の誤り、外部リンク利用上の問題、利用者の入力ミスなどについて、運営者がすべての責任を負うことは困難です。重要な作業や機密情報に関わる場合は、別途確認とバックアップをおすすめします。

サイトは予告なく修正、中断、移転、削除される場合があり、プロジェクトごとの公開状態も運営者の判断により変更されることがあります。`},
        {title:'広告と外部サービス', text:`このサイトは運営のためにGoogle AdSenseなどの広告サービスを使用する場合があります。広告はサイト運営費を補助する目的で表示されることがあり、広告の内容やリンク先の外部サイトはこのサイトが直接管理するものではありません。

訪問者が広告や外部リンクをクリックして別のサイトへ移動した場合、そのサイトのポリシーと規約が適用されます。このサイトは外部サイトのコンテンツ、商品、サービス、個人情報の処理方法について直接責任を負いません。

広告がサイト利用を過度に妨げないよう、位置や表示方法を調整するよう努めます。プロジェクト実行画面や管理者画面のように適切でない領域では、広告を制限する方針で運営します。`},
        {title:'サービス変更', text:`このサイトの構造、プロジェクト一覧、リンク、デザイン、機能、ポリシー文言は、運営状況に応じて修正または削除される場合があります。新しいプロジェクトが追加されることもあり、既存のプロジェクトが非公開または下書き状態に変更されることもあります。

サイト改善、セキュリティ問題、保存容量管理、外部サービスのポリシー変更、広告ポリシー対応などの理由により、一部の機能が変わる場合があります。変更事項はサイトに反映される形で案内され、必要に応じて関連ページの内容を修正することがあります。

利用者はサイトを継続して利用することで、変更後の内容に同意したものとみなされます。重要な変更がある場合は、可能な範囲でページ内容を更新して案内します。`}
      ]
    }
  },
  zh: {
    about: {
      eyebrow:'ABOUT',
      title:'ERBELLO 的项目画廊',
      body:`这里是一个个人画廊，用来整理我以 ERBELLO 这一活动名制作的小型网页项目。这里会逐一收集可以直接打开和使用的作品，例如完整的 HTML 页面、React/JSX 作品、小型游戏、生活工具，以及和设计相关的页面。

与其说这是专业开发者的正式作品集，不如说它更像是我一边独自学习一边制作、慢慢积累起来的个人档案。里面可能还有不足或不够自然的地方，但我希望把想到的点子保存成真正可以点击、打开、运行的形式，所以做了这个空间。

希望来访的人能在这里找到有用的小工具，短暂地玩一玩某个小页面，或者轻松地看看“原来网页项目也可以这样制作”。不是每个项目都完美，但我会慢慢修正、打磨，并一点点更新。请多多关照!!`,
      infoTitle:'ABOUT.INFO',
      blocks:[
        {title:'这些项目是什么？', text:`这里发布的项目，是我借助 AI 的帮助、通过自学独自制作的个人作品。因为一开始并不是以专业开发知识作为基础，所以功能或结构可能并不完美，有些部分也可能保留着实验性的样子。

即便如此，我的目标不是让想法只停留在脑海里，而是把它们做成可以实际打开和使用的网页。有的项目是生活中能派上用场的小工具，有的是可以短暂游玩的小游戏，也有的是用于设计或记录的小实验。

即使有不足和不成熟的地方，如果它们能给某个人带来一点帮助，或者成为有趣的浏览内容，我就会很开心。这个画廊不只是收集完成品的地方，也是记录学习、制作、修改过程的空间。`},
        {title:'活动名 ERBELLO', text:`ERBELLO 是我在个人创作和活动中使用的活动名。一开始我通过 Naver 博客留下各种记录和作品，现在主要在 Twitter 上分享绘画、想法和小型制作物。

我喜欢绘画和音乐这类可以直接表达自己的创作，最近也对 HTML 页面、简单网页应用这类用户可以亲自点击和体验的作品感兴趣。开发方面我还在慢慢学习，所以相比追求完美的技术完成度，我更专注于制作自己想使用、或者也许能帮到别人的小功能。

这个网站就是用来整理这些过程中产生的结果的空间。它把我以 ERBELLO 这个名字制作的各种作品集中在一个地方，方便以后重新查看，也让访问者可以轻松浏览。`},
        {title:'活动计划', text:`如果有新的作品，我会慢慢把它们添加到这个画廊里。未来想主要制作一些可以轻松打开的项目，例如生活中能用到的小工具、短时间能玩的小游戏，以及用于设计或记录的页面。

一次性做出精密又复杂的服务并不容易，但我希望即使只是很小的功能，也能完成到实际可用的程度。已经发布的项目也不会完全放着不管，之后会根据需要补充说明、调整设计，并逐步改进功能。

这个画廊既是展示 ERBELLO 作品的空间，也是记录我学习和尝试的过程。哪怕是轻松制作的小项目，如果能对某个人有一点帮助就很好。今后我也会慢慢添加新的作品。`}
      ]
    },
    privacy: {
      eyebrow:'PRIVACY',
      title:'隐私政策',
      body:`本网站是以 ERBELLO 这一活动名运营的个人项目画廊。网站用于让访问者浏览公开项目、查看详细页面，并运行部分工具或游戏。

本网站不要求会员注册，也不会在普通访问者浏览项目的过程中，主动要求提供姓名、地址、电话号码等直接个人信息。不过，为了网站运营、安全确认、项目浏览量记录、错误检查、广告提供等基本功能，可能会使用一部分技术信息。

可能被收集或使用的信息，仅限于稳定运营网站、改进项目，并在需要时提供广告和统计功能的范围。ERBELLO 不以不必要地收集或出售访问者信息为目的。`,
      infoTitle:'PRIVACY.INFO',
      blocks:[
        {title:'使用的信息', text:`本网站可能使用的信息，仅限于基本网站运营所需的信息。例如访问过的页面、项目浏览量、是否发生错误、浏览器或设备环境等，用于确认网站是否正常运行的信息。

管理员添加或修改项目时输入的标题、说明、标签、图片、代码、联系方式链接等，会为了网站运营而被保存。这些信息可能会显示在项目卡片、详细页面、联系方式页面等位置。

普通访问者无需创建账号即可使用本网站。不过，在使用项目时，不建议输入个人信息、密码、付款信息、身份证件号码等敏感信息。如果通过外部链接跳转到其他服务，则适用该外部服务的隐私政策。`},
        {title:'广告和 Cookie', text:`本网站可能会为了运营而使用 Google AdSense 等广告服务。显示广告时，Google 或第三方广告提供商可能会使用 Cookie 来投放广告、衡量广告效果，或防止无效点击。

Cookie 是保存在访问者浏览器中的小型信息，可能用于广告投放、统计分析、防止重复广告、安全确认等。访问者可以通过浏览器设置限制或删除 Cookie，也可以通过 Google 的广告设置管理个性化广告相关选项。

包括 Google 在内的第三方供应商会使用 Cookie，根据访问者以往访问本网站或其他网站的情况投放广告。访问者可以在 Google 广告设置（https://adssettings.google.com）中停用个性化广告，也可以在 www.aboutads.info/choices 停用部分第三方供应商的 Cookie。详情请参阅 https://policies.google.com/technologies/ads。

我会尽量调整广告，避免它们过度影响网站使用。在项目运行页面、管理员页面、私密项目锁定页面等不适合显示广告的区域，会以限制广告为原则进行运营。`},
        {title:'保留和删除', text:`为了网站运营而保存的信息，可能会在需要期间保留。项目数据、浏览量、页面文案、联系方式链接等，可能会一直保留到网站运营者直接修改或删除为止。

不再需要的信息可能会在运营过程中被整理或删除。由于网站结构调整、项目删除、服务迁移、存储空间管理等原因，部分信息也可能被修改或移除。

如果访问者通过外部链接进行联系，或跳转到其他服务，该外部服务处理的信息不由本网站直接管理。如需提出与个人信息相关的咨询或删除请求，可以通过联系方式页面中登记的链接进行联系。`},
        {title:'联系', text:`如果对本隐私政策有疑问，或在使用网站时需要进行隐私相关咨询，可以通过联系方式页面中登记的链接联系。

本网站是个人运营的项目画廊，因此我会在可行范围内确认咨询内容并采取必要措施。但是，跳转到外部服务后发生的信息处理，或广告平台自行处理的数据，适用相应服务的政策。

本隐私政策可能会根据网站运营方式、广告设置、功能变更而修改。如有变更，将通过更新本页面内容的方式进行说明。`}
      ]
    },
    terms: {
      eyebrow:'TERMS',
      title:'使用条款',
      body:`本网站是为了整理和分享以 ERBELLO 这一活动名制作的个人项目而建立的画廊。访问者可以浏览公开项目，并使用各项目的详细页面和运行页面。

这里发布的项目并非专业服务或商业工具，而是以个人学习、实验和记录为目的制作的作品。部分功能可能具有较强的测试性质，可能会因使用环境不同而无法正常运行，或显示效果有所差异。

使用本网站即视为同意以下说明。网站结构、功能、项目列表、链接、政策文案等，可能会根据运营情况进行修改或删除。`,
      infoTitle:'TERMS.INFO',
      blocks:[
        {title:'个人项目画廊', text:`本网站是用于整理完整 HTML 页面、React/JSX 作品、小型游戏和工具的个人项目画廊。每个项目都以学习、实验、个人使用和分享为目的制作，并不保证所有项目都具有专业品质或完全稳定性。

访问者可以直接运行公开项目，但不建议将其用于重要业务或敏感信息处理。计算器、转换器、生成器等工具仅作为参考提供，不保证结果的准确性或适用于特定目的。

私密项目或草稿项目可能会根据运营者的设置限制访问。公开状态、项目结构、链接、说明文字等，可能会根据运营者判断进行变更。`},
        {title:'内容使用', text:`本网站中登记的项目、说明、图片、设计、代码结构等，除非另有标注，均为运营者以 ERBELLO 这一活动名制作或整理的作品。访问者可以浏览网站并用于个人用途，但不建议未经许可复制、再分发、商业使用，或删除来源后重新发布。

部分项目可能具有粉丝制作、非官方工具、个人实验作品的性质。即使某个项目参考了特定游戏、角色、服务或品牌，也不意味着它与官方服务或权利人有直接关系。

如果担心外部版权、商标权、肖像权等权利问题，可以通过联系方式页面进行咨询。确认后，我会在可行范围内考虑必要措施。`},
        {title:'用户注意事项', text:`访问者不得以违法目的、侵犯他人权利的目的，或对服务造成过度负担的方式使用本网站项目。不建议在项目运行页面输入个人信息、密码、付款信息、敏感文件等。

部分项目是在浏览器中运行的小型工具，因此结果可能会受到用户设备环境、浏览器版本、网络状态的影响。使用文件转换、代码生成、计算功能等时，重要结果应务必再次确认。

在使用网站过程中跳转到外部链接时，适用该外部网站的条款和隐私政策。外部网站上发生的问题，遵循该服务的运营政策。`},
        {title:'责任限制', text:`本网站是个人运营的项目画廊，网站和项目会尽可能在可行范围内稳定提供。但并不保证所有功能始终无错误运行、在所有环境中显示完全相同，或完全适合某一特定目的。

对于因使用项目可能产生的数据丢失、计算错误、转换结果错误、外部链接使用问题、用户输入失误等，运营者难以承担全部责任。涉及重要工作或敏感信息时，建议另行确认并做好备份。

本网站可能在没有事先通知的情况下被修改、中断、迁移或删除，各项目的公开状态也可能根据运营者判断发生变化。`},
        {title:'广告和外部服务', text:`本网站可能会为了运营而使用 Google AdSense 等广告服务。广告可能会作为辅助网站运营费用的方式显示，广告内容及其连接的外部网站不由本网站直接管理。

访问者点击广告或外部链接跳转到其他网站时，适用该网站的政策和条款。本网站不对外部网站的内容、商品、服务或个人信息处理方式承担直接责任。

我会尽量调整广告位置和展示方式，避免广告过度影响网站使用。在项目运行页面、管理员页面等不适合显示广告的区域，会以限制广告为原则进行运营。`},
        {title:'服务变更', text:`本网站的结构、项目列表、链接、设计、功能、政策文案等，可能会根据运营情况进行修改或删除。可能会添加新项目，也可能会将现有项目改为私密或草稿状态。

由于网站改进、安全问题、存储空间管理、外部服务政策变更、广告政策应对等原因，部分功能可能会发生变化。变更事项会以反映到网站上的方式进行说明，必要时也会修改相关页面内容。

访问者继续使用本网站，即视为同意变更后的内容。如有重要变更，将在可行范围内更新页面内容进行说明。`}
      ]
    }
  }
};

  if (typeof module === 'object' && module.exports) module.exports = PAGE_CONTENT_DEFAULTS;
  else root.ERBELLO_PAGE_DEFAULTS = PAGE_CONTENT_DEFAULTS;
})(typeof window !== 'undefined' ? window : globalThis);
