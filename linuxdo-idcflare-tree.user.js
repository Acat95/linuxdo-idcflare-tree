// ==UserScript==
// @name         LinuxDo/IDCFlare树形评论
// @namespace    https://linux.do/
// @version      1.3.5
// @description  在 Linux DO 和 IDCFlare 的话题页显示两层楼中楼，保留原生回复、点赞和管理能力
// @author       ACat95
// @license      MIT
// @match        https://linux.do/*
// @match        https://idcflare.com/*
// @run-at       document-start
// @grant        unsafeWindow
// @icon         data:image/png;base64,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
// ==/UserScript==

(() => {
  "use strict";

  const page = typeof unsafeWindow === "undefined" ? window : unsafeWindow;
  const PREFIX = "ldr-native-tree";
  const MODE_KEY = `${PREFIX}:mode`;
  const SORT_KEY = `${PREFIX}:sort`;
  const STYLE_ID = `${PREFIX}-style`;
  const TOOLBAR_ID = `${PREFIX}-toolbar`;
  const NESTED_LOADING_ID = `${PREFIX}-loading`;
  const TOPIC_PREVIEW_ID = `${PREFIX}-topic-preview`;
  const TOPIC_COOKED_SELECTOR =
    ".post-stream .topic-post .topic-body .cooked";
  const NESTED_TOPIC_COOKED_SELECTOR = [
    ".topic-post .cooked",
    "#post_1 .cooked",
    '[data-post-number="1"] .cooked',
    '.cooked[data-post-number="1"]',
  ].join(", ");
  const FALSE_EMPTY_CLASS = `${PREFIX}-false-empty`;
  const TARGET_KEY_PREFIX = `${PREFIX}:target:`;
  const TARGET_TTL_MS = 5 * 60 * 1000;
  const INITIALIZATION_TIMEOUT_MS = 8000;
  const TOPIC_PREVIEW_WAIT_MS = 1000;
  const SORT_SYNC_TIMEOUT_MS = 12000;
  const FLOOR_TARGET_TIMEOUT_MS = 12000;
  const CONTEXT_FETCH_MAX_ATTEMPTS = 3;
  const RETRY_DELAY_MS = 100;
  const VALID_SORTS = new Set(["top", "new", "old"]);
  const SORT_LABELS = { top: "热门", new: "最新", old: "最早" };
  const NESTED_ROUTE_PATCH = Symbol.for(`${PREFIX}:nested-route-patch`);
  const NESTED_POST_COLLAPSE_PATCH = Symbol.for(
    `${PREFIX}:nested-post-collapse-patch`,
  );
  const NAVIGATION_STATE = Symbol.for(`${PREFIX}:navigation-state`);
  const TREE_FAILURE_MESSAGE =
    "无法激活官方树状评论组件。站点可能已经升级页面结构。";
  const TWO_LEVEL_PATCH = Symbol.for(`${PREFIX}:two-level-patch`);
  const BRANCH_PREVIEW_LIMIT = 2;
  const twoLevelTopics = new WeakMap();
  const twoLevelComponents = new WeakMap();
  const idcFlatTopics = new Map();
  let installedIdcFlareFallback = false;
  const navigationState = (page[NAVIGATION_STATE] ||= {
    pendingTopicId: null,
    pendingToken: 0,
    preactivatedTopicId: null,
  });

  let scheduled = false;
  let routeInProgress = false;
  let lastLocation = location.href;
  let lastTopicId = null;
  let failureTimer = null;
  let failedTopicId = null;
  let contextRetryTimer = null;
  let contextWaitStartedAt = 0;
  let contextWaitTopicId = null;
  let focusGeneration = 0;
  let focusTask = null;
  let mutationObserver = null;
  let mutationObserverRoot = null;
  let enhancedNestedView = null;
  let topicPreview = null;
  let topicPreviewTopicId = null;
  let topicPreviewWaitStartedAt = 0;
  let topicPreviewWaitTopicId = null;
  let topicPreviewWaitTimer = null;
  let floorNormalizationKey = null;
  let nestedReadyTopicId = null;
  let nestedReadySort = null;
  let nestedReadyStartedAt = 0;
  let nestedReadyTimer = null;
  let failedFloorTargetKey = null;
  const rootNodeSnapshots = new WeakMap();

  function parseReplyPostNumber(segment) {
    if (!/^\d+$/.test(segment || "")) return null;
    const postNumber = Number(segment);
    return postNumber > 1 ? postNumber : null;
  }

  function parseTopicPath(pathname = location.pathname) {
    const segments = pathname.split("/").filter(Boolean);
    if (segments[0] !== "t") return null;

    if (/^\d+$/.test(segments[1] || "")) {
      return {
        basePath: `/t/${segments[1]}`,
        id: Number(segments[1]),
        slug: "topic",
        postNumber: parseReplyPostNumber(segments[2]),
      };
    }

    if (!/^\d+$/.test(segments[2] || "")) return null;
    return {
      basePath: `/t/${segments[1]}/${segments[2]}`,
      id: Number(segments[2]),
      slug: segments[1],
      postNumber: parseReplyPostNumber(segments[3]),
    };
  }

  function handleTopicNavigation(event) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    let link = event.target?.closest?.("a[href]");
    if (!link) {
      const topicRow = event.target?.closest?.(
        ".topic-list-item, .latest-topic-list-item",
      );
      link = topicRow?.querySelector?.("a.raw-topic-link[href]") || null;
    }
    if (
      !link ||
      link.hasAttribute("download") ||
      (link.target && link.target !== "_self")
    ) {
      return;
    }

    const destination = new URL(link.href, location.href);
    if (destination.origin !== location.origin) return;

    const currentRoute = parseTopicPath();
    const destinationRoute = parseTopicPath(destination.pathname);
    if (!destinationRoute || destinationRoute.id === currentRoute?.id) return;
    if (preferredMode() !== "tree") return;

    const { discourseUrl, topic } = discourseContext();
    installIdcFlareFallback();
    installTwoLevelReplies();
    installNestedPostCollapsePatch();
    clearPendingTopicNavigation();
    const canPreactivate = shouldPreactivateTopicLink(
      link,
      currentRoute,
      topic,
    );
    if (canPreactivate) {
      queuePendingTopicNavigation(destinationRoute.id);
    }
    installNestedRouteHooks(discourseUrl);
    if (!destinationRoute.postNumber) return;
    if (!canPreactivate) return;

    if (
      !routeWithinDiscourse(
        discourseUrl,
        fullTopicUrl(destinationRoute, destination.href),
      )
    ) {
      return;
    }

    saveFloorTarget(destinationRoute);
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  function shouldPreactivateTopicLink(link, currentRoute, topic) {
    const topicRow = link.closest?.(
      ".topic-list-item, .latest-topic-list-item",
    );
    if (!topicRow || topicRow.matches?.(".bookmark-list-item")) return false;
    if (
      /^\/(?:my|u\/[^/]+)\/(?:messages|activity\/bookmarks)(?:\/|$)/.test(
        location.pathname,
      )
    ) {
      return false;
    }

    if (currentRoute) {
      return (
        Number(topic?.id) === currentRoute.id && topic?.archetype === "regular"
      );
    }
    return true;
  }

  function clearPendingTopicNavigation() {
    navigationState.pendingTopicId = null;
    navigationState.pendingToken = Number(navigationState.pendingToken || 0) + 1;
  }

  function queuePendingTopicNavigation(topicId) {
    navigationState.pendingTopicId = topicId;
    const token = navigationState.pendingToken;
    window.setTimeout(() => {
      if (navigationState.pendingToken === token) {
        navigationState.pendingTopicId = null;
      }
    }, 0);
  }

  function targetKey(topicId) {
    return `${TARGET_KEY_PREFIX}${topicId}`;
  }

  function saveFloorTarget(route) {
    if (!route?.postNumber) return;
    sessionStorage.setItem(
      targetKey(route.id),
      JSON.stringify({
        postNumber: route.postNumber,
        savedAt: Date.now(),
      }),
    );
  }

  function pendingFloorTarget(route) {
    try {
      const value = JSON.parse(sessionStorage.getItem(targetKey(route.id)));
      if (
        !Number.isInteger(value?.postNumber) ||
        value.postNumber < 1 ||
        Date.now() - value.savedAt > TARGET_TTL_MS
      ) {
        sessionStorage.removeItem(targetKey(route.id));
        return null;
      }
      return value.postNumber;
    } catch {
      sessionStorage.removeItem(targetKey(route.id));
      return null;
    }
  }

  function clearFloorTarget(topicId, expectedPostNumber = null) {
    if (
      expectedPostNumber !== null &&
      pendingFloorTarget({ id: topicId }) !== expectedPostNumber
    ) {
      return false;
    }
    sessionStorage.removeItem(targetKey(topicId));
    return true;
  }

  function fullTopicUrl(route, href = location.href) {
    const url = new URL(href, location.href);
    url.pathname = route.basePath;
    url.searchParams.delete("context");
    url.searchParams.delete("collapse_replies");
    return url.href;
  }

  function captureFloorTarget(route = parseTopicPath()) {
    if (!route?.postNumber || preferredMode() !== "tree") return false;
    saveFloorTarget(route);
    return true;
  }

  function routeWithinDiscourse(discourseUrl, href) {
    if (typeof discourseUrl?.routeTo !== "function") return false;

    try {
      const destination = new URL(href, location.href);
      discourseUrl.routeTo(
        `${destination.pathname}${destination.search}${destination.hash}`,
      );
      return true;
    } catch {
      return false;
    }
  }

  function collapseNestedPostReplies(component) {
    if (!component?.hasReplies || !component.effectiveExpanded) return false;

    component.expanded = false;
    component.collapsed = false;
    component.lineHighlighted = false;
    component.args.expansionState?.set(component.args.post.post_number, {
      expanded: false,
      collapsed: false,
    });
    return true;
  }

  function wrappedActionDescriptor(descriptor, intercept) {
    if (typeof descriptor?.get === "function") {
      const handlers = new WeakMap();
      return {
        configurable: descriptor.configurable,
        enumerable: descriptor.enumerable,
        get() {
          let handler = handlers.get(this);
          if (!handler) {
            const original = descriptor.get.call(this);
            handler = (...args) => intercept(this, original, args);
            handlers.set(this, handler);
          }
          return handler;
        },
      };
    }

    if (typeof descriptor?.value === "function") {
      return {
        ...descriptor,
        value(...args) {
          const original = (...originalArgs) =>
            descriptor.value.apply(this, originalArgs);
          return intercept(this, original, args);
        },
      };
    }

    return null;
  }

  function installNestedPostCollapsePatch() {
    if (preferredMode() !== "tree") return false;

    let NestedPost;
    try {
      NestedPost = page.require?.("discourse/components/nested/post")?.default;
    } catch {
      return false;
    }

    const prototype = NestedPost?.prototype;
    if (!prototype) return false;
    if (prototype[NESTED_POST_COLLAPSE_PATCH]) return true;

    const depthLineDescriptor = Object.getOwnPropertyDescriptor(
      prototype,
      "handleDepthLine",
    );
    const toggleDescriptor = Object.getOwnPropertyDescriptor(
      prototype,
      "toggleExpanded",
    );
    const wrappedDepthLine = wrappedActionDescriptor(
      depthLineDescriptor,
      (component, original, args) => {
        if (
          !component.site?.mobileView &&
          collapseNestedPostReplies(component)
        ) {
          return;
        }
        return original(...args);
      },
    );
    const wrappedToggle = wrappedActionDescriptor(
      toggleDescriptor,
      (component, original, args) => {
        const target = args[0]?.currentTarget;
        const clickedParentLine = target?.classList?.contains(
          "nested-post__parent-line-btn",
        );
        if (
          clickedParentLine &&
          !component.site?.mobileView &&
          collapseNestedPostReplies(component)
        ) {
          return;
        }
        if (!component.expanded && component.effectiveExpanded &&
            !component.args.forceExpanded && component.hasReplies) {
          component.expanded = true;
        }
        return original(...args);
      },
    );
    if (!wrappedDepthLine || !wrappedToggle) return false;

    try {
      Object.defineProperty(prototype, "handleDepthLine", wrappedDepthLine);
      Object.defineProperty(prototype, "toggleExpanded", wrappedToggle);
      Object.defineProperty(prototype, NESTED_POST_COLLAPSE_PATCH, {
        configurable: true,
        value: true,
      });
      return true;
    } catch {
      try {
        Object.defineProperty(
          prototype,
          "handleDepthLine",
          depthLineDescriptor,
        );
        Object.defineProperty(prototype, "toggleExpanded", toggleDescriptor);
      } catch {
        // A locked upstream component keeps its native collapse behavior.
      }
      return false;
    }
  }

  function installIdcFlareFallback() {
    if (location.hostname !== "idcflare.com" || installedIdcFlareFallback) return;
    try {
      const module = page.require?.("discourse/lib/ajax");
      const originalAjax = module?.ajax;
      if (typeof originalAjax !== "function") return;

      const ajax = function (url, options) {
        const method = options?.type || options?.method || "GET";
        if (preferredMode() !== "tree" || method.toUpperCase() !== "GET" ||
            typeof url !== "string" || !url.startsWith("/n/")) {
          return originalAjax.apply(this, arguments);
        }
        const endpoint = new URL(url, location.origin);
        const match = /^\/n\/[^/]+\/(\d+)(?:\/(?:context\/)?(\d+))?\.json$/.exec(endpoint.pathname);
        if (!match || endpoint.origin !== location.origin) return originalAjax.apply(this, arguments);

        const topicId = Number(match[1]);
        const near = Number(match[2]) || null;
        const fallback = () => idcFlatResponse(originalAjax, topicId, near, endpoint.searchParams);
        if (idcFlatTopics.has(topicId)) return fallback();
        return originalAjax.apply(this, arguments).then((data) => {
          return (near ? data?.target_post : Array.isArray(data?.roots)) ? data : fallback();
        }, (error) => {
          if (Number(error?.jqXHR?.status ?? error?.status) !== 404) throw error;
          return fallback();
        });
      };
      module.ajax = ajax;
      installedIdcFlareFallback = module.ajax === ajax;
    } catch {
      // Native Nested Replies remains available on builds with read-only exports.
    }
  }

  async function idcFlatResponse(ajax, topicId, near, params) {
    let state = idcFlatTopics.get(topicId);
    if (!state) {
      state = { posts: new Map(), cursors: new Map(), queue: Promise.resolve() };
      state.topic = ajax(`/t/${topicId}.json`).then((data) => {
        const stream = data?.post_stream;
        if (!Array.isArray(stream?.posts)) throw new Error("Missing topic post stream");
        for (const post of stream.posts) state.posts.set(Number(post.id), post);
        state.ids = [...new Set((stream.stream || stream.posts.map((post) => post.id)).map(Number))];
        const { post_stream, ...topic } = data;
        return topic;
      }).catch((error) => {
        if (idcFlatTopics.get(topicId) === state) idcFlatTopics.delete(topicId);
        throw error;
      });
      idcFlatTopics.set(topicId, state);
      if (idcFlatTopics.size > 5) idcFlatTopics.delete(idcFlatTopics.keys().next().value);
    }

    const topic = await state.topic;
    const sort = VALID_SORTS.has(params.get("sort")) ? params.get("sort") : preferredSort();
    const posts = state.posts;
    const serialize = (post) => ({
      ...post, direct_reply_count: Number(post.direct_reply_count ?? post.reply_count) || 0,
      children: [],
    });
    const payload = {
      topic, sort, effective_sort: sort, message_bus_last_id: topic.message_bus_last_id,
      suggested_topics: topic.suggested_topics, related_topics: topic.related_topics,
      op_post: [...posts.values()].find((post) => Number(post.post_number) === 1),
    };

    if (near) {
      const byNumber = async (number) => {
        const known = [...posts.values()].find((post) => Number(post.post_number) === number);
        if (known) return known;
        const post = await ajax(`/posts/by_number/${topicId}/${number}.json`);
        if (Number(post?.topic_id) !== topicId || Number(post.post_number) !== number) {
          throw new Error("Invalid floor");
        }
        posts.set(Number(post.id), post);
        return post;
      };
      const target = await byNumber(near);
      const ancestors = [];
      const visited = new Set([near]);
      let parent = Number(target.reply_to_post_number);
      while (parent > 1 && !visited.has(parent)) {
        visited.add(parent);
        let post;
        try {
          post = await byNumber(parent);
        } catch (error) {
          if (Number(error?.jqXHR?.status ?? error?.status) !== 404) throw error;
          break;
        }
        ancestors.unshift(serialize(post));
        parent = Number(post.reply_to_post_number);
      }
      return { ...payload, target_post: serialize(target), ancestor_chain: ancestors };
    }

    const number = Math.max(0, Number.parseInt(params.get("page"), 10) || 0);
    const limit = 20;
    let cursor = state.cursors.get(sort);
    if (!cursor) {
      cursor = { offset: 0, roots: [], ids: sort === "new" ? state.ids.slice().reverse() : state.ids };
      state.cursors.set(sort, cursor);
    }
    const response = state.queue.then(async () => {
      const stop = (number + 1) * limit;
      while (cursor.roots.length <= stop && cursor.offset < cursor.ids.length) {
        const ids = cursor.ids.slice(cursor.offset, cursor.offset + limit);
        const missing = ids.filter((id) => !posts.has(id));
        if (missing.length) {
          const data = await ajax(`/t/${topicId}/posts.json`, { data: { post_ids: missing } });
          if (!Array.isArray(data?.post_stream?.posts)) throw new Error("Missing posts");
          for (const post of data.post_stream.posts) posts.set(Number(post.id), post);
        }
        const roots = ids.map((id) => posts.get(id)).filter((post) =>
          Number(post?.post_number) > 1 && !(Number(post.reply_to_post_number) > 1),
        );
        if (sort === "top") roots.sort((a, b) => compareRootNodes({ post: a }, { post: b }, sort));
        cursor.roots.push(...roots);
        cursor.offset += ids.length;
      }

      const roots = cursor.roots.slice(number * limit, stop).map((root) => ({
        ...serialize(root),
        children: [...posts.values()].filter((post) => Number(post.reply_to_post_number) === Number(root.post_number))
          .map(serialize),
      }));
      return {
        ...payload, roots, page: number,
        has_more_roots: cursor.roots.length > stop || cursor.offset < cursor.ids.length,
      };
    });
    state.queue = response.catch(() => {});
    return response;
  }

  function installNestedRouteHooks(discourseUrl) {
    const container = discourseUrl?.container;
    if (!container?.lookup) return false;

    let installed = false;
    for (const routeName of [
      "route:topic.from-params",
      "route:topic.from-params-near",
    ]) {
      let topicRoute;
      try {
        topicRoute = container.lookup(routeName);
      } catch {
        continue;
      }
      if (!topicRoute || typeof topicRoute.model !== "function") continue;
      if (topicRoute[NESTED_ROUTE_PATCH]) {
        installed = true;
        continue;
      }

      const originalModel = topicRoute.model;
      try {
        topicRoute.model = function (params, transition) {
          let topic;
          try {
            topic = this.modelFor?.("topic");
            const topicId = Number(topic?.id);
            const shouldPreactivate =
              navigationState.pendingTopicId === topicId;
            if (shouldPreactivate) {
              navigationState.pendingTopicId = null;
            }
            if (
              shouldPreactivate &&
              preferredMode() === "tree" &&
              (!topic?.archetype || topic.archetype === "regular") &&
              typeof topic?.set === "function"
            ) {
              topic.set("is_nested_view", true);
              navigationState.preactivatedTopicId = topicId;
              routeInProgress = true;

              const queryParams = transition?.to?.queryParams;
              if (queryParams && !VALID_SORTS.has(queryParams.sort)) {
                try {
                  queryParams.sort = preferredSort();
                } catch {
                  // A frozen transition falls back to the site's default sort.
                }
              }
            }
            return originalModel.call(this, params, transition);
          } catch (error) {
            if (
              topic &&
              navigationState.preactivatedTopicId === Number(topic.id)
            ) {
              navigationState.preactivatedTopicId = null;
              routeInProgress = false;
              topic.set?.("is_nested_view", false);
            }
            throw error;
          }
        };
        topicRoute[NESTED_ROUTE_PATCH] = true;
        installed = true;
      } catch {
        // A locked route instance will use activateTree after navigation.
      }
    }
    return installed;
  }

  function normalizeRegularFloorUrl(route, discourseUrl) {
    if (!route?.postNumber || preferredMode() !== "tree") return false;

    const key = `${route.id}:${route.postNumber}:${location.href}`;
    if (floorNormalizationKey === key) return true;

    floorNormalizationKey = key;
    saveFloorTarget(route);

    if (!routeWithinDiscourse(discourseUrl, fullTopicUrl(route))) {
      floorNormalizationKey = null;
      return false;
    }
    return true;
  }

  function preferredMode() {
    return localStorage.getItem(MODE_KEY) === "native" ? "native" : "tree";
  }

  function preferredSort() {
    const stored = localStorage.getItem(SORT_KEY);
    return VALID_SORTS.has(stored) ? stored : "top";
  }

  function currentSort() {
    const fromUrl = new URL(location.href).searchParams.get("sort");
    if (VALID_SORTS.has(fromUrl)) return fromUrl;
    return preferredSort();
  }

  function routeUrl(mode) {
    const url = new URL(location.href);
    if (mode === "tree") {
      url.searchParams.set("sort", currentSort());
    } else {
      url.searchParams.delete("sort");
      url.searchParams.delete("context");
      url.searchParams.delete("collapse_replies");
    }
    return `${url.pathname}${url.search}${url.hash}`;
  }

  function discourseContext() {
    let discourseUrl;
    try {
      discourseUrl = page.require?.("discourse/lib/url")?.default;
    } catch {
      return {};
    }

    let topicController;
    try {
      topicController = discourseUrl?.container?.lookup("controller:topic");
    } catch {
      // Topic routes can still be patched while the controller is unavailable.
    }
    return { discourseUrl, topicController, topic: topicController?.model };
  }

  function getNestedController(discourseUrl) {
    try {
      return discourseUrl?.container?.lookup("controller:nested") || null;
    } catch {
      return null;
    }
  }

  function modelValue(model, ...keys) {
    for (const key of keys) {
      const direct = model?.[key];
      if (direct !== undefined && direct !== null) return direct;
      try {
        const value = model?.get?.(key);
        if (value !== undefined && value !== null) return value;
      } catch {
        // Some Discourse models expose properties without Ember's get API.
      }
    }
    return null;
  }

  function topicHasReplies(topic) {
    let known = false;
    const replyValue = modelValue(topic, "reply_count", "replyCount");
    if (replyValue !== null) {
      const replyCount = Number(replyValue);
      if (Number.isFinite(replyCount)) {
        known = true;
        if (replyCount > 0) return true;
      }
    }
    const postsValue = modelValue(topic, "posts_count", "postsCount");
    if (postsValue !== null) {
      const postsCount = Number(postsValue);
      if (Number.isFinite(postsCount)) {
        known = true;
        if (postsCount > 1) return true;
      }
    }
    return known ? false : null;
  }

  function clearNestedReadyTimer() {
    clearTimeout(nestedReadyTimer);
    nestedReadyTimer = null;
  }

  function resetNestedReadiness() {
    clearNestedReadyTimer();
    nestedReadyTopicId = null;
    nestedReadySort = null;
    nestedReadyStartedAt = 0;
  }

  function nestedViewIsReady(route, topic, nestedView, nestedController) {
    if (!route || !nestedView) return false;

    const expectedSort = currentSort();
    if (nestedReadyTopicId !== route.id || nestedReadySort !== expectedSort) {
      resetNestedReadiness();
      nestedReadyTopicId = route.id;
      nestedReadySort = expectedSort;
      nestedReadyStartedAt = Date.now();
    }

    const scheduleCheck = () => {
      if (nestedReadyTimer) return;
      nestedReadyTimer = window.setTimeout(() => {
        nestedReadyTimer = null;
        scheduleReconcile();
      }, 250);
    };
    if (
      Number(modelValue(topic, "id")) !== route.id ||
      !nestedController ||
      Number(modelValue(nestedController.topic, "id")) !== route.id
    ) {
      scheduleCheck();
      return false;
    }

    const elapsed = Date.now() - nestedReadyStartedAt;
    const sortWaitTimedOut = elapsed >= SORT_SYNC_TIMEOUT_MS;
    const controllerSort = modelValue(
      nestedController,
      "sort",
      "sortOrder",
      "sort_order",
    );
    if (
      !sortWaitTimedOut &&
      VALID_SORTS.has(controllerSort) &&
      controllerSort !== expectedSort
    ) {
      scheduleCheck();
      return false;
    }

    const roots = nestedController.rootNodes;
    const hasRoots = Number(roots?.length) > 0;
    const hasRenderedPosts = Boolean(
      nestedView.querySelector?.(".nested-post__article"),
    );
    const hasReplies = topicHasReplies(topic);
    // A sort timeout relaxes metadata synchronization only; it does not prove
    // that the comment tree has rendered.
    if ((hasRoots && hasRenderedPosts) || hasReplies === false) {
      clearNestedReadyTimer();
      return true;
    }

    scheduleCheck();
    return false;
  }

  function setNestedLoadingState(nestedView, loading) {
    const existing = document.getElementById(NESTED_LOADING_ID);
    if (!loading) {
      existing?.remove();
      nestedView?.removeAttribute("aria-busy");
      document
        .querySelectorAll(`.${FALSE_EMPTY_CLASS}`)
        .forEach((node) => node.classList.remove(FALSE_EMPTY_CLASS));
      return;
    }

    nestedView.setAttribute("aria-busy", "true");
    nestedView.querySelectorAll("div, p, span").forEach((node) => {
      if (node.children.length > 0) return;
      const text = node.textContent?.trim() || "";
      if (/^(暂无回复。?|No replies yet\.?)$/i.test(text)) {
        node.classList.add(FALSE_EMPTY_CLASS);
      }
    });

    const status = existing || document.createElement("div");
    if (!existing) {
      status.id = NESTED_LOADING_ID;
      status.setAttribute("role", "status");
      status.textContent = "评论加载中…";
    }
    const controls = nestedView.querySelector(".nested-view__controls");
    if (controls && status.previousElementSibling !== controls) {
      controls.after(status);
    } else if (status.parentElement !== nestedView) {
      nestedView.prepend(status);
    }
  }

  function removeTopicPreview() {
    topicPreview?.remove();
    document
      .querySelectorAll(`#${TOPIC_PREVIEW_ID}`)
      .forEach((preview) => preview.remove());
    topicPreview = null;
    topicPreviewTopicId = null;
  }

  function clearTopicPreviewWait() {
    clearTimeout(topicPreviewWaitTimer);
    topicPreviewWaitTimer = null;
    topicPreviewWaitStartedAt = 0;
    topicPreviewWaitTopicId = null;
  }

  function resetTopicPreview() {
    clearTopicPreviewWait();
    removeTopicPreview();
  }

  function captureTopicPreview(route) {
    const cooked = document.querySelector(TOPIC_COOKED_SELECTOR);
    if (!route || !cooked) return false;

    const content = cooked.cloneNode(true);
    content.removeAttribute?.("id");
    content.querySelectorAll?.("[id]").forEach((node) =>
      node.removeAttribute("id"),
    );

    const preview = document.createElement("div");
    preview.id = TOPIC_PREVIEW_ID;
    preview.dataset.topicId = String(route.id);
    preview.append(content);
    resetTopicPreview();
    topicPreview = preview;
    topicPreviewTopicId = route.id;
    return true;
  }

  function topicPreviewSourceIsReady(route) {
    if (document.querySelector(TOPIC_COOKED_SELECTOR)) {
      clearTopicPreviewWait();
      return true;
    }

    if (topicPreviewWaitTopicId !== route.id) {
      clearTopicPreviewWait();
      topicPreviewWaitTopicId = route.id;
      topicPreviewWaitStartedAt = Date.now();
    }
    const elapsed = Date.now() - topicPreviewWaitStartedAt;
    if (elapsed >= TOPIC_PREVIEW_WAIT_MS) {
      clearTopicPreviewWait();
      return true;
    }
    if (!topicPreviewWaitTimer) {
      topicPreviewWaitTimer = window.setTimeout(() => {
        topicPreviewWaitTimer = null;
        scheduleReconcile();
      }, Math.min(RETRY_DELAY_MS, TOPIC_PREVIEW_WAIT_MS - elapsed));
    }
    return false;
  }

  function placeTopicPreview(route, nestedView) {
    if (
      !nestedView ||
      topicPreviewTopicId !== route?.id ||
      !topicPreview
    ) {
      return false;
    }
    if (nestedView.querySelector(NESTED_TOPIC_COOKED_SELECTOR)) {
      resetTopicPreview();
      return false;
    }
    if (nestedView.firstElementChild !== topicPreview) {
      nestedView.prepend(topicPreview);
    }
    return true;
  }

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return true;
    if (!document.head) return false;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${TOOLBAR_ID} {
        align-items: center;
        background: var(--secondary, #fff);
        border: 1px solid var(--primary-low, #d7dadc);
        border-radius: 8px;
        display: flex;
        flex-wrap: wrap;
        gap: .55rem;
        justify-content: space-between;
        margin: .75rem 0;
        padding: .55rem .7rem;
      }
      #${TOOLBAR_ID} .ldr-toolbar__status {
        color: var(--primary-medium, #6a6a6b);
        font-size: .82rem;
      }
      #${TOOLBAR_ID} .ldr-toolbar__title {
        color: var(--primary, #1a1a1b);
        font-size: .88rem;
        font-weight: 700;
        margin-right: .35rem;
      }
      #${TOOLBAR_ID} button {
        background: var(--primary-very-low, #f6f7f8);
        border: 1px solid var(--primary-low, #d7dadc);
        border-radius: 999px;
        color: var(--primary, #1a1a1b);
        cursor: pointer;
        font: inherit;
        font-size: .8rem;
        padding: .35rem .68rem;
      }
      #${TOOLBAR_ID} button:hover {
        border-color: var(--tertiary, #0088cc);
        color: var(--tertiary, #0088cc);
      }
      .nested-view__controls-right {
        align-items: center;
        display: flex;
        gap: .5rem;
      }
      .nested-view__controls .ldr-new-replies-btn {
        margin: 0;
        white-space: nowrap;
      }
      #${NESTED_LOADING_ID} {
        align-items: center;
        color: var(--primary-medium, #6a6a6b);
        display: flex;
        gap: .55rem;
        justify-content: center;
        min-height: 10rem;
      }
      #${NESTED_LOADING_ID}::before {
        animation: ldr-loading-spin .8s linear infinite;
        border: 2px solid var(--primary-low, #d7dadc);
        border-radius: 50%;
        border-top-color: var(--tertiary, #0088cc);
        content: "";
        height: 1rem;
        width: 1rem;
      }
      #${TOPIC_PREVIEW_ID} {
        border-bottom: 1px solid var(--primary-low, #d7dadc);
        margin: 0 0 .75rem;
        overflow-wrap: anywhere;
        padding: .25rem 0 1rem;
      }
      #${TOPIC_PREVIEW_ID} > .cooked {
        margin: 0;
      }
      .${FALSE_EMPTY_CLASS} {
        display: none !important;
      }
      .nested-view[aria-busy="true"] .nested-view__controls {
        visibility: hidden;
      }
      .nested-view__new-replies.ldr-new-replies-source {
        display: none;
      }
      .nested-view .cooked .ldr-clamped-content {
        max-height: var(--ldr-max-height);
        overflow: hidden;
        position: relative;
      }
      .nested-view .cooked .ldr-clamped-content::after {
        background: linear-gradient(transparent, var(--secondary, #fff));
        bottom: 0;
        content: "";
        height: 3rem;
        left: 0;
        pointer-events: none;
        position: absolute;
        right: 0;
      }
      .nested-view .cooked .ldr-clamped-content.ldr-expanded {
        max-height: none;
      }
      .nested-view .cooked .ldr-clamped-content.ldr-expanded::after {
        display: none;
      }
      .nested-view .cooked .ldr-expand-content {
        background: transparent;
        border: 0;
        color: var(--tertiary, #0088cc);
        cursor: pointer;
        display: block;
        font: inherit;
        font-size: .78rem;
        margin: .2rem 0 .45rem;
        padding: .2rem 0;
      }
      .nested-view img.avatar {
        height: 32px;
        width: 32px;
      }
      .nested-view .cooked img:not(.avatar):not(.emoji) {
        height: auto;
        max-width: 100%;
        object-fit: contain;
      }
      .nested-view .cooked pre { overflow: auto; }
      .nested-view .ldr-reply-target {
        color: rgb(64, 143, 202);
        margin-inline-start: .45em;
        overflow-wrap: anywhere;
      }
      .nested-view .nested-post__op-badge { display: none; }
      .nested-view > .ldr-original-timeline {
        display: block !important;
        pointer-events: none;
      }
      .ldr-original-timeline .start-date,
      .ldr-original-timeline .timeline-ago,
      .ldr-original-timeline .now-date {
        color: var(--primary-med-or-secondary-med, var(--primary-medium, #949494));
      }
      .ldr-original-timeline .timeline-replies {
        color: var(--primary, #1a1a1b);
        display: block;
        font-weight: 700;
      }
      .ldr-original-timeline .timeline-ago { display: block; }
      .ldr-original-timeline .now-date {
        display: inline-block;
        margin-block-start: var(--space-2, .5em);
      }
      .ldr-original-timeline .timeline-footer-controls {
        position: static;
        margin-block-start: 1em;
      }
      .ldr-original-timeline .show-summary {
        align-items: center;
        background: var(--secondary, #fff);
        border: 1px solid var(--primary-low-mid, #ccc);
        border-radius: var(--d-button-border-radius, .25em);
        color: var(--d-button-default-text-color, var(--primary, #333));
        display: inline-flex;
        font-size: var(--font-down-1, .875em);
        gap: .4em;
        padding: .45em .65em;
        white-space: nowrap;
      }
      .ldr-original-timeline .show-summary svg {
        block-size: 1em;
        inline-size: 1em;
        margin-inline: 0;
      }
      @media (min-width: 600px) {
        .nested-view:has(> .ldr-original-timeline) {
          --ldr-timeline-width: clamp(10em, 22vw, 14em);
          box-sizing: border-box;
          padding-inline-end: calc(var(--ldr-timeline-width) + 1em);
          position: relative;
        }
        .nested-view > .ldr-original-timeline {
          inset-block: 1.5em 0;
          inset-inline-end: 0;
          position: absolute;
          inline-size: var(--ldr-timeline-width);
        }
        .nested-view > .ldr-original-timeline > .topic-timeline {
          inset-block-start: calc(var(--header-offset, 60px) + 1.5em);
          position: sticky;
        }
        .ldr-original-timeline .timeline-scrollarea {
          border: 0;
          border-inline-start: 1px solid var(--topic-timeline-border-color, #d1e6f5);
          block-size: clamp(170px, calc((100vh - var(--header-offset, 60px)) / 2), 300px);
          margin-block-start: .5em;
          margin-inline: .5em 0;
          position: relative;
        }
        .ldr-original-timeline .timeline-scroller {
          align-items: center;
          block-size: 50px;
          display: flex;
          margin-inline: -.22em 0;
        }
        .ldr-original-timeline .timeline-handle {
          background-color: var(--topic-timeline-handle-color, #b9dbef);
          block-size: 100%;
          border-radius: .8em;
          inline-size: .35em;
          flex: none;
        }
        .ldr-original-timeline .timeline-scroller-content {
          inset-inline-start: 0;
          padding-inline-start: var(--space-4, 1em);
          position: absolute;
        }
      }
      @media (max-width: 599px) {
        .nested-view > .ldr-original-timeline {
          font-size: .82rem;
          margin-block-end: .25rem;
          text-align: end;
        }
        .ldr-original-timeline .topic-timeline { min-inline-size: 0; }
        .ldr-original-timeline .timeline-scrollarea { border: 0; margin: 0; }
        .ldr-original-timeline .timeline-scroller { display: block; margin: 0; }
        .ldr-original-timeline .timeline-scroller-content {
          position: static;
          padding: 0;
        }
        .ldr-original-timeline :is(
          .timeline-date-wrapper, .timeline-handle, .timeline-ago, .timeline-footer-controls
        ) { display: none; }
      }
      .nested-view .ldr-original-floor-number {
        color: var(--tertiary, #0088cc);
        margin-left: .45em;
        white-space: nowrap;
      }
      .ldr-native-tree-error {
        background: var(--danger-low, #ffebe6);
        border: 1px solid var(--danger-medium, #e45735);
        border-radius: 6px;
        color: var(--primary, #1a1a1b);
        margin: .75rem 0;
        padding: .65rem .8rem;
      }
      .ldr-floor-target-error {
        align-items: center;
        color: var(--danger, #c14924);
        display: flex;
        font-size: .8rem;
        gap: .5rem;
        margin: .35rem 0;
      }
      .ldr-floor-target-error button {
        background: transparent;
        border: 0;
        color: var(--tertiary, #0088cc);
        cursor: pointer;
        font: inherit;
        padding: .2rem;
      }
      .nested-post__article.ldr-floor-target {
        animation: ldr-floor-target-pulse 2.4s ease-out;
        outline: 2px solid var(--tertiary, #0088cc);
        outline-offset: 4px;
      }
      @keyframes ldr-floor-target-pulse {
        0%, 35% { background: color-mix(in srgb, var(--tertiary, #0088cc) 16%, transparent); }
        100% { background: transparent; }
      }
      @keyframes ldr-loading-spin {
        to { transform: rotate(360deg); }
      }
    `;
    document.head.append(style);
    return true;
  }

  function staticTimelineDate(date) {
    if (!Number.isFinite(date.getTime())) return "";
    try {
      const timelineDate = page.require?.("discourse/components/topic-timeline/container")?.timelineDate;
      if (timelineDate) return timelineDate(date);
    } catch {
      // Allow older builds to use the same Chinese date layout.
    }
    const month = `${date.getMonth() + 1}月`;
    return date.getFullYear() === new Date().getFullYear()
      ? `${month} ${date.getDate()} 日`
      : `${date.getFullYear()} 年 ${month}`;
  }

  function staticTimelineAge(date) {
    if (!Number.isFinite(date.getTime())) return "";
    try {
      const relativeAge = page.require?.("discourse/lib/formatter")?.relativeAge;
      if (relativeAge) return relativeAge(date, { addAgo: true, defaultFormat: staticTimelineDate });
    } catch {
      // A partially initialized forum can still show the relative date.
    }
    const minutes = Math.max(1, Math.round(Math.abs(Date.now() - date.getTime()) / 60000));
    if (minutes < 45) return `${minutes} 分钟 前`;
    if (minutes < 1410) return `${Math.round(minutes / 60)} 小时 前`;
    if (minutes <= 14 * 1440) return `${Math.round(minutes / 1440)} 天 前`;
    return staticTimelineDate(date);
  }

  function placeStaticTimeline(nestedView, topic, opPost) {
    let timeline = nestedView.querySelector(":scope > .ldr-original-timeline");
    if (!timeline) {
      timeline = document.createElement("aside");
      timeline.className = "ldr-original-timeline timeline-container";
      timeline.setAttribute("aria-label", "话题时间轴");
      // Match the display-only parts of Discourse's topic timeline markup.
      timeline.innerHTML = `
        <div class="topic-timeline">
          <div class="timeline-scrollarea-wrapper">
            <div class="timeline-date-wrapper"><time class="start-date"></time></div>
            <div class="timeline-scrollarea">
              <div class="timeline-scroller">
                <div class="timeline-handle" aria-hidden="true"></div>
                <div class="timeline-scroller-content">
                  <strong class="timeline-replies"></strong>
                  <time class="timeline-ago"></time>
                </div>
              </div>
            </div>
            <div class="timeline-date-wrapper"><time class="now-date"></time></div>
          </div>
          <div class="timeline-footer-controls">
            <span class="show-summary btn btn-default btn-small">
              <svg class="fa d-icon d-icon-layer-group svg-icon" aria-hidden="true" viewBox="0 0 24 24">
                <path fill="currentColor" d="M12 2 1 7l11 5 11-5-11-5ZM3 10l9 4 9-4 2 1.5-11 5-11-5L3 10Zm0 5 9 4 9-4 2 1.5-11 5-11-5L3 15Z"/>
              </svg>
              <span class="d-button-label">热门回复</span>
            </span>
          </div>
        </div>
      `;
      if (document.getElementById("layer-group")) {
        try {
          const icon = page.require?.("discourse/lib/icon-library")?.iconElement?.("layer-group");
          if (icon?.nodeType === 1) timeline.querySelector(".show-summary svg").replaceWith(icon);
        } catch {
          // The standalone icon also works before the site sprite has loaded.
        }
      }
      nestedView.prepend(timeline);
    }

    const count = ["posts_count", "postsCount", "highest_post_number"]
      .map((key) => Number(modelValue(topic, key)))
      .find((value) => Number.isInteger(value) && value > 0) ?? 1;
    const createdAt = modelValue(topic, "created_at", "createdAt") ||
      modelValue(opPost, "created_at", "createdAt");
    const lastPostedAt = modelValue(topic, "last_posted_at", "lastPostedAt") || createdAt;
    const signature = `${count}:${createdAt}:${lastPostedAt}`;
    if (timeline.dataset.signature === signature) return;

    timeline.dataset.signature = signature;
    timeline.querySelector(".timeline-replies").textContent = `1 / ${count}`;
    const start = new Date(createdAt ?? NaN);
    const end = new Date(lastPostedAt ?? NaN);
    const date = staticTimelineDate(start);
    for (const [selector, label, timestamp] of [
      [".start-date", date, start],
      [".timeline-ago", date, start],
      [".now-date", staticTimelineAge(end), end],
    ]) {
      const time = timeline.querySelector(selector);
      time.textContent = label;
      if (label) time.dateTime = timestamp.toISOString();
      else time.removeAttribute("datetime");
    }
  }

  function makeToolbar(mode) {
    let toolbar = document.getElementById(TOOLBAR_ID);
    if (!toolbar) {
      toolbar = document.createElement("div");
      toolbar.id = TOOLBAR_ID;
    }
    const signature = `${mode}:${currentSort()}`;
    if (toolbar.dataset.signature === signature) return toolbar;
    toolbar.dataset.signature = signature;
    toolbar.replaceChildren();

    const summary = document.createElement("div");
    const title = document.createElement("span");
    title.className = "ldr-toolbar__title";
    title.textContent = mode === "tree" ? "🌳 树状评论" : "原始评论视图";
    const status = document.createElement("span");
    status.className = "ldr-toolbar__status";
    status.textContent =
      mode === "tree"
        ? `官方 Nested Replies · ${SORT_LABELS[currentSort()]}`
        : "Discourse 线性楼层";
    summary.append(title, status);

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = mode === "tree" ? "切换到原始视图" : "启用树状评论";
    button.addEventListener("click", () =>
      switchMode(mode === "tree" ? "native" : "tree"),
    );
    toolbar.append(summary, button);
    return toolbar;
  }

  function placeToolbar(mode) {
    const toolbar = makeToolbar(mode);
    if (mode === "tree") {
      const controls = document.querySelector(".nested-view__controls");
      if (controls && toolbar.nextElementSibling !== controls)
        controls.before(toolbar);
      return Boolean(controls);
    }

    const stream = document.querySelector(".post-stream");
    if (stream && toolbar.nextElementSibling !== stream) stream.before(toolbar);
    return Boolean(stream);
  }

  function placeNewRepliesButton() {
    const controlsRight = document.querySelector(
      ".nested-view__controls-right",
    );
    const source = document.querySelector(
      ".nested-view > .nested-view__new-replies .nested-view__new-replies-btn",
    );
    let proxy = document.querySelector(".ldr-new-replies-btn");

    if (!controlsRight || !source) {
      proxy?.remove();
      return;
    }

    source
      .closest(".nested-view__new-replies")
      ?.classList.add("ldr-new-replies-source");

    if (!proxy) {
      proxy = document.createElement("button");
      proxy.type = "button";
      proxy.className = "btn btn-primary ldr-new-replies-btn";
      proxy.addEventListener("click", () => {
        const liveSource = document.querySelector(
          ".nested-view > .nested-view__new-replies .nested-view__new-replies-btn",
        );
        if (!liveSource) return;
        proxy.disabled = true;
        liveSource.click();
        window.setTimeout(scheduleReconcile, RETRY_DELAY_MS);
      });
    }

    const text = source.textContent.trim();
    if (proxy.textContent !== text) proxy.textContent = text;
    proxy.disabled = source.disabled;
    const label = source.getAttribute("aria-label");
    if (label) proxy.setAttribute("aria-label", label);
    else proxy.removeAttribute("aria-label");
    if (proxy.parentElement !== controlsRight) controlsRight.append(proxy);
  }

  function showFailure(message) {
    if (document.querySelector(".ldr-native-tree-error")) return;
    const stream = document.querySelector(".post-stream");
    if (!stream) return;
    const error = document.createElement("div");
    error.className = "ldr-native-tree-error";
    error.textContent = `${message} 已保留原始评论区。`;
    stream.before(error);
  }

  function clearFailure() {
    document
      .querySelectorAll(".ldr-native-tree-error")
      .forEach((node) => node.remove());
  }

  function clearActivationTimer() {
    clearTimeout(failureTimer);
    failureTimer = null;
  }

  function clearContextWait() {
    clearTimeout(contextRetryTimer);
    contextRetryTimer = null;
    contextWaitStartedAt = 0;
    contextWaitTopicId = null;
  }

  function invalidateFocusTask() {
    focusGeneration += 1;
    focusTask = null;
  }

  function switchMode(mode) {
    localStorage.setItem(MODE_KEY, mode);
    failedTopicId = null;
    routeInProgress = false;
    clearActivationTimer();
    clearContextWait();
    resetNestedReadiness();
    invalidateFocusTask();
    resetTopicPreview();
    failedFloorTargetKey = null;
    setNestedLoadingState(document.querySelector(".nested-view"), false);
    clearFloorTargetFailure();
    clearFailure();
    document.getElementById(TOOLBAR_ID)?.remove();

    if (mode === "native") {
      // Nested mode replaces the topic's post stream model. A full reload is
      // the only reliable way to reconstruct the server-backed linear stream.
      location.reload();
      return;
    }

    scheduleReconcile();
  }

  function clampElement(element, maxHeight, label) {
    if (element.dataset.ldrClampChecked === "true") return;
    element.dataset.ldrClampChecked = "true";

    const apply = () => {
      if (!element.isConnected || element.scrollHeight <= maxHeight + 12)
        return;
      element.classList.add("ldr-clamped-content");
      element.style.setProperty("--ldr-max-height", `${maxHeight}px`);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ldr-expand-content";
      button.textContent = `展开${label}`;
      button.addEventListener("click", () => {
        const expanded = element.classList.toggle("ldr-expanded");
        button.textContent = expanded ? `收起${label}` : `展开${label}`;
      });
      element.after(button);
    };

    if (element instanceof HTMLImageElement && !element.complete) {
      element.addEventListener("load", apply, { once: true });
    } else {
      requestAnimationFrame(apply);
    }
  }

  function enhanceLongCodeBlocks(root = document) {
    if (
      root instanceof Element &&
      root.matches(".cooked pre") &&
      root.closest(".nested-view")
    ) {
      clampElement(root, 420, "代码");
    }
    root.querySelectorAll?.(".cooked pre").forEach((pre) => {
      if (pre.closest(".nested-view")) clampElement(pre, 420, "代码");
    });
  }

  function enhanceNestedFloorNumbers(root = document) {
    const selector = ".nested-post__article[data-post-number]";
    const articles = [];
    if (root.matches?.(selector)) articles.push(root);
    root.querySelectorAll?.(selector).forEach((article) =>
      articles.push(article),
    );

    let enhanced = 0;
    for (const article of articles) {
      const postNumber = Number(article.dataset?.postNumber);
      if (!Number.isInteger(postNumber) || postNumber <= 1) continue;

      const timestamp = article.querySelector?.(
        ".relative-date, time, [data-time]",
      );
      const timestampContainer = timestamp?.closest?.("a") || timestamp;
      if (!timestampContainer?.after) continue;

      let floorNumber = article.querySelector?.(
        ".ldr-original-floor-number",
      );
      if (!floorNumber) {
        floorNumber = document.createElement("span");
        floorNumber.className = "ldr-original-floor-number";
        timestampContainer.after(floorNumber);
        enhanced += 1;
      } else if (timestampContainer.nextElementSibling !== floorNumber) {
        timestampContainer.after(floorNumber);
      }
      const text = `#${postNumber}`;
      if (floorNumber.textContent !== text) floorNumber.textContent = text;
    }
    return enhanced;
  }

  function rememberSort() {
    const sort = new URL(location.href).searchParams.get("sort");
    if (VALID_SORTS.has(sort) && document.querySelector(".nested-view")) {
      localStorage.setItem(SORT_KEY, sort);
    }
  }

  function nodePostNumber(node) {
    return Number(node?.post?.post_number);
  }

  function compareNodesChronologically(left, right) {
    const leftNumber = nodePostNumber(left);
    const rightNumber = nodePostNumber(right);
    if (!Number.isFinite(leftNumber) || !Number.isFinite(rightNumber)) return 0;
    return leftNumber - rightNumber;
  }

  function nodeLikeCount(node) {
    const count = Number(node?.post?.like_count ?? node?.post?.likeCount);
    return Number.isFinite(count) ? count : 0;
  }

  function compareRootNodes(left, right, sort) {
    if (sort === "top") {
      const likeDifference = nodeLikeCount(right) - nodeLikeCount(left);
      if (likeDifference !== 0) return likeDifference;
    }
    const chronological = compareNodesChronologically(left, right);
    return sort === "new" ? -chronological : chronological;
  }

  function insertRootNodeInOrder(roots, node, sort) {
    const result = [...roots];
    const index = result.findIndex(
      (existing) => compareRootNodes(node, existing, sort) < 0,
    );
    if (index === -1) result.push(node);
    else result.splice(index, 0, node);
    return result;
  }

  function mergeFocusedNode(existing, incoming) {
    if (nodePostNumber(existing) !== nodePostNumber(incoming)) return existing;
    const children = [...(existing.children || [])];
    for (const incomingChild of incoming.children || []) {
      const index = children.findIndex(
        (child) => nodePostNumber(child) === nodePostNumber(incomingChild),
      );
      if (index === -1) children.push(incomingChild);
      else children[index] = mergeFocusedNode(children[index], incomingChild);
    }
    children.sort(compareNodesChronologically);
    return {
      ...existing,
      children,
      _renderKey: `${existing._renderKey || existing.post.id}:focus:${Date.now()}`,
      __ldrFocusedRoot: Boolean(existing.__ldrFocusedRoot),
    };
  }

  function findNodePath(node, postNumber, path = []) {
    const nextPath = [...path, node];
    if (nodePostNumber(node) === postNumber) return nextPath;
    for (const child of node.children || []) {
      const found = findNodePath(child, postNumber, nextPath);
      if (found) return found;
    }
    return null;
  }

  function branchTopicState(topic) {
    let state = twoLevelTopics.get(topic);
    if (!state) {
      state = { posts: new Map(), branches: new Map() };
      twoLevelTopics.set(topic, state);
    }
    return state;
  }

  function rememberBranchNodes(topic, branch, nodes) {
    const posts = branchTopicState(topic).posts;
    const pending = [...(nodes || [])];
    while (pending.length) {
      const node = pending.pop();
      const number = nodePostNumber(node);
      if (!(number > 1)) continue;
      posts.set(number, node.post);
      if (number !== branch.root) {
        branch.nodes.set(number, { ...node, children: [] });
      }
      for (const child of node.children || []) pending.push(child);
    }
  }

  function compareReplyTimes(left, right) {
    const time = Date.parse(left.post.created_at) - Date.parse(right.post.created_at);
    return time || compareNodesChronologically(left, right);
  }

  function branchNodes(branch) {
    return [...branch.nodes.values()].sort(compareReplyTimes);
  }

  function branchSize(branch) {
    if (branch.complete) return branch.nodes.size;
    const ids = new Set(branch.ids || []);
    for (const { post } of branch.nodes.values()) ids.add(Number(post.id));
    return Math.max(branch.total, ids.size);
  }

  function showBranchPreview(component, branch, all = false) {
    const nodes = branchNodes(branch);
    const focusedIndex = nodes.findIndex((node) => nodePostNumber(node) === branch.target);
    component.childNodes = all || focusedIndex >= BRANCH_PREVIEW_LIMIT
      ? nodes
      : nodes.slice(0, BRANCH_PREVIEW_LIMIT);
    component.loaded = true;
    component.hasMore = branchSize(branch) > component.childNodes.length;
  }

  async function loadBranchReplies(component, branch, all) {
    const { topic } = component.args;
    const root = branchTopicState(topic).posts.get(branch.root);
    const postStream = modelValue(topic, "postStream");
    const ajaxModule = page.require?.("discourse/lib/ajax");
    const ajax = ajaxModule?.ajax || ajaxModule?.default;
    if (!root?.id || !postStream?.findPostsByIds || !ajax) return;

    if (!branch.ids) {
      branch.indexRequest ||= ajax(`/posts/${Number(root.id)}/reply-ids.json`)
        .then((rows) => {
          if (!Array.isArray(rows)) throw new Error("No reply index");
          const ids = rows.map((row) => Number(row.id ?? row))
            .filter((id) => Number.isInteger(id) && id > 0 && id !== Number(root.id));
          branch.ids = [...new Set(ids)].sort((left, right) => left - right);
          return branch.ids;
        }).finally(() => { branch.indexRequest = null; });
      await branch.indexRequest;
    }

    const knownIds = new Set([...branch.nodes.values()].map((node) => Number(node.post.id)));
    const wanted = (all ? branch.ids : branch.ids.slice(0, BRANCH_PREVIEW_LIMIT))
      .filter((id) => !knownIds.has(id));
    for (let start = 0; start < wanted.length; start += 20) {
      if (component.isDestroying || component.isDestroyed || component.args.topic !== topic) return;
      const postIds = wanted.slice(start, start + 20);
      const posts = await postStream.findPostsByIds(postIds, { background: true });
      if (component.isDestroying || component.isDestroyed || component.args.topic !== topic) return;
      if (!posts?.length) throw new Error("Replies could not be loaded");
      const related = posts.filter((post) => Number(post.reply_to_post_number) > 1);
      const relatedIds = new Set(related.map((post) => Number(post.id)));
      branch.ids = branch.ids.filter((id) => !postIds.includes(id) || relatedIds.has(id));
      rememberBranchNodes(topic, branch, related.map((post) => ({
        post, children: [], _renderKey: post.id,
      })));
    }
    if (all) branch.complete = true;
  }

  function fetchMoreForBranch(component, branch, all) {
    if (component.loadingMore) return branch.request;
    if (branch.complete || (branchSize(branch) <= branch.nodes.size && branch.totalKnown)) {
      showBranchPreview(component, branch, all);
      return;
    }

    component.loadingMore = true;
    const request = (async () => {
      try {
        await loadBranchReplies(component, branch, all);
      } catch {
        // Keep the original load-more button available to retry a failed request.
      } finally {
        if (!component.isDestroying && !component.isDestroyed) {
          component.loadingMore = false;
          showBranchPreview(component, branch, all);
          scheduleReconcile();
        }
        if (branch.request === request) branch.request = null;
      }
    })();
    branch.request = request;
    return request;
  }

  function installTwoLevelReplies() {
    let childPrototype;
    let postPrototype;
    try {
      childPrototype = page.require?.("discourse/components/nested/post-children")?.default?.prototype;
      postPrototype = page.require?.("discourse/components/nested/post")?.default?.prototype;
    } catch {
      return false;
    }
    if (!childPrototype || !postPrototype) return false;
    if (childPrototype[TWO_LEVEL_PATCH]) return true;

    const hydrate = childPrototype._hydrateFromArgs;
    const created = childPrototype._onChildCreated;
    const more = Object.getOwnPropertyDescriptor(childPrototype, "loadMore");
    const label = Object.getOwnPropertyDescriptor(childPrototype, "loadMoreLabel");
    const hasReplies = Object.getOwnPropertyDescriptor(postPrototype, "hasReplies");
    const expanded = Object.getOwnPropertyDescriptor(postPrototype, "effectiveExpanded");
    const maxDepth = Object.getOwnPropertyDescriptor(postPrototype, "atMaxDepth");
    const loadMore = wrappedActionDescriptor(more, (component, original, args) => {
      const branch = twoLevelComponents.get(component);
      if (!branch) return original(...args);
      return fetchMoreForBranch(component, branch, true);
    });
    if (!hydrate || !loadMore || !Object.isExtensible(childPrototype) ||
        ![label, hasReplies, expanded, maxDepth].every((descriptor) =>
          descriptor?.get && descriptor.configurable) ||
        !more.configurable) return false;

    const hydratingRoot = (component) =>
      preferredMode() === "tree" && Number(component.args.depth) === 0 &&
      Number(component.args.parentPostNumber) > 1;

    Object.defineProperties(postPrototype, {
      hasReplies: { ...hasReplies, get() {
        return preferredMode() === "tree" && Number(this.args.depth) > 0
          ? false : hasReplies.get.call(this);
      } },
      effectiveExpanded: { ...expanded, get() {
        if (preferredMode() === "tree" && Number(this.args.depth) > 0) return false;
        if (expanded.get.call(this)) return true;
        return preferredMode() === "tree" && Number(this.args.depth) === 0 &&
          !this.args.expansionState?.has(this.args.post.post_number) && this.hasReplies;
      } },
      atMaxDepth: { ...maxDepth, get() {
        return preferredMode() === "tree" && Number(this.args.depth) > 0 ||
          maxDepth.get.call(this);
      } },
    });

    Object.defineProperties(childPrototype, {
      [TWO_LEVEL_PATCH]: { value: true },
      loadMore,
      loadMoreLabel: { ...label, get() {
        const branch = twoLevelComponents.get(this);
        return branch ? `${branchSize(branch)} 条回复` : label.get.call(this);
      } },
      _hydrateFromArgs: { configurable: true, writable: true, value() {
        if (!hydratingRoot(this)) return hydrate.call(this);
        if (this._identityKey === this.identityKey) return;
        this._identityKey = this.identityKey;
        this._activeCacheKey = this._cacheKeyFor?.();
        const { topic, path, parentPostNumber, preloadedChildren, totalDescendantCount } = this.args;
        const rootNumber = Number(parentPostNumber);
        const state = branchTopicState(topic);
        const root = path?.at(-1);
        let branch = state.branches.get(rootNumber);
        if (!branch) {
          branch = { root: rootNumber, nodes: new Map(), total: 0 };
          state.branches.set(rootNumber, branch);
        }
        if (!state.posts.has(1) && topic.postStream?.postForPostNumber) {
          const op = topic.postStream.postForPostNumber(1);
          if (op) state.posts.set(1, op);
        }
        if (nodePostNumber(root) === rootNumber) state.posts.set(rootNumber, root.post);
        const node = state.posts.get(rootNumber) || topic.postStream?.postForPostNumber?.(rootNumber);
        if (node) state.posts.set(rootNumber, node);
        rememberBranchNodes(topic, branch, preloadedChildren);
        const total = totalDescendantCount ?? node?.total_descendant_count;
        branch.total = Math.max(branch.total, Number(total) || 0, Number(this.args.directReplyCount) || 0);
        branch.totalKnown = total !== undefined && total !== null;
        twoLevelComponents.set(this, branch);
        branch.component = new WeakRef(this);
        showBranchPreview(this, branch);
        if (branchSize(branch) > branch.nodes.size || !branch.totalKnown && branch.total > 0) {
          queueMicrotask(() => {
            if (!this.isDestroying && !this.isDestroyed && twoLevelComponents.get(this) === branch) {
              fetchMoreForBranch(this, branch, false);
            }
          });
        }
      } },
      _onChildCreated: { configurable: true, writable: true, value(event) {
        const branch = twoLevelComponents.get(this);
        if (!branch) return created?.call(this, event);
        const { topic } = this.args;
        const parent = Number(event.parentPostNumber ?? event.post?.reply_to_post_number);
        if (Number(event.topicId) !== Number(topic.id) ||
            parent !== branch.root && !branch.nodes.has(parent)) return;
        const wasFullyVisible = this.childNodes.length > BRANCH_PREVIEW_LIMIT && !this.hasMore;
        rememberBranchNodes(topic, branch, [{ post: event.post, children: [] }]);
        showBranchPreview(this, branch, wasFullyVisible);
      } },
    });
    return true;
  }

  function revealTwoLevelReply(controller, path) {
    const [root] = path;
    const target = path.at(-1);
    const topic = controller.topic;
    if (!topic || !root || target === root) return path;
    const number = nodePostNumber(root);
    const state = branchTopicState(topic);
    const branch = state.branches.get(number) || { root: number, nodes: new Map(), total: 0 };
    state.branches.set(number, branch);
    branch.target = nodePostNumber(target);
    rememberBranchNodes(topic, branch, [root]);
    controller.expansionState?.set(number, { expanded: true, collapsed: false });
    const component = branch.component?.deref();
    if (component && !component.isDestroying && !component.isDestroyed) {
      showBranchPreview(component, branch);
    } else if (controller.rootNodes?.includes(root)) {
      controller.rootNodes = controller.rootNodes.map((node) => node === root
        ? { ...root, _renderKey: `ldr-two-level-focus:${number}:${branch.target}:${Date.now()}` }
        : node);
    }
    return [root, target];
  }

  function enhanceReplyTargets(view, controller) {
    const topic = controller?.topic;
    if (!topic) return;
    const state = branchTopicState(topic);
    for (const root of controller.rootNodes || []) {
      if (root.post) state.posts.set(nodePostNumber(root), root.post);
    }
    if (controller.opPost) state.posts.set(1, controller.opPost);
    for (const article of view.querySelectorAll(".nested-post__article[data-post-number]")) {
      const number = Number(article.dataset.postNumber);
      const post = state.posts.get(number) || topic.postStream?.postForPostNumber?.(number);
      const parent = state.posts.get(Number(post?.reply_to_post_number));
      const username = post?.reply_to_user?.username || parent?.username;
      const names = article.querySelector(".topic-meta-data .names, .names");
      let tag = article.querySelector(".ldr-reply-target");
      if (!username || !names || !(Number(post?.reply_to_post_number) > 0)) {
        tag?.remove();
        continue;
      }
      if (!tag) {
        tag = document.createElement("span");
        tag.className = "ldr-reply-target";
      }
      if (names.lastElementChild !== tag) names.append(tag);
      const text = `@${username}`;
      if (tag.textContent !== text) tag.textContent = text;
    }
  }

  function dedupeRootNodes(nestedController) {
    if (!nestedController) return;
    const roots = nestedController?.rootNodes || [];
    const snapshot = rootNodeSnapshots.get(nestedController);
    if (snapshot?.roots === roots && snapshot.length === roots.length) return;

    const groups = new Map();
    roots.forEach((root, index) => {
      const number = nodePostNumber(root);
      const key = Number.isFinite(number) ? `post:${number}` : root;
      const group = groups.get(key) || [];
      group.push({ index, root });
      groups.set(key, group);
    });

    const mergedByIndex = new Map();
    let hasDuplicates = false;
    for (const group of groups.values()) {
      if (group.length === 1) continue;
      hasDuplicates = true;
      // Once pagination supplies the full node, keep its data and position.
      const official =
        group.find(({ root }) => !root.__ldrFocusedRoot) || group[0];
      let merged = official.root;
      for (const entry of group) {
        if (entry !== official) merged = mergeFocusedNode(merged, entry.root);
      }
      mergedByIndex.set(official.index, {
        ...merged,
        __ldrFocusedRoot: Boolean(official.root.__ldrFocusedRoot),
      });
    }

    if (!hasDuplicates) {
      rootNodeSnapshots.set(nestedController, {
        roots,
        length: roots.length,
      });
      return;
    }

    const deduped = [];
    roots.forEach((root, index) => {
      const number = nodePostNumber(root);
      const key = Number.isFinite(number) ? `post:${number}` : root;
      const group = groups.get(key);
      if (group.length === 1) deduped.push(root);
      else if (mergedByIndex.has(index)) deduped.push(mergedByIndex.get(index));
    });
    nestedController.rootNodes = deduped;
    rootNodeSnapshots.set(nestedController, {
      roots: deduped,
      length: deduped.length,
    });
  }

  function clearFloorTargetFailure() {
    document
      .querySelectorAll(".ldr-floor-target-error")
      .forEach((node) => node.remove());
  }

  function showFloorTargetFailure(postNumber, key, retryable = true) {
    clearFloorTargetFailure();
    const toolbar = document.getElementById(TOOLBAR_ID);
    if (!toolbar) return;
    const message = document.createElement("div");
    message.className = "ldr-floor-target-error";
    const text = document.createElement("span");
    text.textContent = `已显示完整评论树，但无法定位楼层 #${postNumber}。`;
    message.append(text);
    if (retryable) {
      const retry = document.createElement("button");
      retry.type = "button";
      retry.textContent = "重试定位";
      retry.addEventListener("click", () => {
        if (failedFloorTargetKey === key) failedFloorTargetKey = null;
        message.remove();
        scheduleReconcile();
      });
      message.append(retry);
    }
    toolbar.after(message);
  }

  function isFocusTaskCurrent(task) {
    if (focusTask !== task || focusGeneration !== task.generation) return false;
    const route = parseTopicPath();
    return (
      preferredMode() === "tree" &&
      route?.id === task.topicId &&
      (!route.postNumber || route.postNumber === task.postNumber) &&
      pendingFloorTarget(route) === task.postNumber
    );
  }

  function waitForFloorTargetElement(task) {
    const selector = `.nested-view .nested-post__article[data-post-number="${task.postNumber}"]`;
    return new Promise((resolve) => {
      const observerRoot =
        document.querySelector("#main-outlet") ||
        document.body ||
        document.documentElement;
      if (!observerRoot) {
        resolve(null);
        return;
      }

      let observer = null;
      let timer = null;
      let settled = false;
      const finish = (target) => {
        if (settled) return;
        settled = true;
        observer?.disconnect();
        clearTimeout(timer);
        resolve(target);
      };
      const check = () => {
        if (!isFocusTaskCurrent(task)) {
          finish(null);
          return;
        }
        const target = document.querySelector(selector);
        if (target) finish(target);
      };

      observer = new MutationObserver(check);
      observer.observe(observerRoot, { childList: true, subtree: true });
      timer = window.setTimeout(() => finish(null), FLOOR_TARGET_TIMEOUT_MS);
      check();
    });
  }

  async function scrollToFloorTarget(task) {
    const target = await waitForFloorTargetElement(task);
    if (!isFocusTaskCurrent(task)) return false;
    if (target) {
      clearFloorTargetFailure();
      failedFloorTargetKey = null;
      target.classList.add("ldr-floor-target");
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      clearFloorTarget(task.topicId, task.postNumber);
      window.setTimeout(
        () => target.classList.remove("ldr-floor-target"),
        3000,
      );
      return true;
    }

    failedFloorTargetKey = task.key;
    showFloorTargetFailure(task.postNumber, task.key);
    return false;
  }

  function contextErrorIsTerminal(error) {
    const status = Number(error?.jqXHR?.status ?? error?.status);
    return [400, 401, 403, 404].includes(status);
  }

  async function fetchFloorContext(task, ajax, url) {
    let lastError;
    for (
      let attempt = 0;
      attempt < CONTEXT_FETCH_MAX_ATTEMPTS;
      attempt += 1
    ) {
      try {
        return await ajax(url);
      } catch (error) {
        lastError = error;
        if (
          !isFocusTaskCurrent(task) ||
          contextErrorIsTerminal(error) ||
          attempt === CONTEXT_FETCH_MAX_ATTEMPTS - 1
        ) {
          throw error;
        }
        await new Promise((resolve) =>
          window.setTimeout(resolve, 300 * 2 ** attempt),
        );
      }
    }
    throw lastError;
  }

  function focusPendingFloor(route, topic, discourseUrl) {
    const postNumber = pendingFloorTarget(route);
    if (!postNumber) return;
    const key = `${route.id}:${postNumber}`;
    if (failedFloorTargetKey === key) return;
    if (focusTask?.key === key) return focusTask.promise;

    const task = {
      generation: (focusGeneration += 1),
      key,
      postNumber,
      promise: null,
      topicId: route.id,
    };
    focusTask = task;
    task.promise = (async () => {
      const nestedController = getNestedController(discourseUrl);
      if (!nestedController) throw new Error("nested controller unavailable");
      if (!isFocusTaskCurrent(task)) return;

      if (postNumber === 1) {
        clearFloorTargetFailure();
        failedFloorTargetKey = null;
        window.scrollTo({ top: 0, behavior: "smooth" });
        clearFloorTarget(route.id, postNumber);
        return;
      }

      const loadedPath = (nestedController.rootNodes || [])
        .map((root) => findNodePath(root, postNumber))
        .find(Boolean);
      if (loadedPath) {
        nestedController.setFocusedPostNumber?.(postNumber, revealTwoLevelReply(nestedController, loadedPath));
        await scrollToFloorTarget(task);
        return;
      }

      const ajaxModule = page.require?.("discourse/lib/ajax");
      const ajax = ajaxModule?.ajax || ajaxModule?.default;
      const processNode = page.require?.("discourse/lib/process-node")?.default;
      const store = discourseUrl.container.lookup("service:store");
      if (!ajax || !processNode || !store || !nestedController) {
        throw new Error("nested services unavailable");
      }

      const query = new URLSearchParams({
        sort: currentSort(),
        track_visit: "true",
      });
      const slug = modelValue(topic, "slug") || route.slug;
      const data = await fetchFloorContext(
        task,
        ajax,
        `/n/${slug}/${route.id}/context/${postNumber}.json?${query}`,
      );
      if (!isFocusTaskCurrent(task)) return;
      if (Number(nestedController.topic?.id) !== route.id) {
        window.setTimeout(scheduleReconcile, RETRY_DELAY_MS);
        return;
      }

      const targetNode = processNode(store, topic, {
        ...data.target_post,
        children: data.target_post?.children || [],
      });
      const ancestorNodes = (data.ancestor_chain || []).map((ancestor) =>
        processNode(store, topic, { ...ancestor, children: [] }),
      );
      let chainTip = targetNode;
      for (let index = ancestorNodes.length - 1; index >= 0; index -= 1) {
        const ancestor = ancestorNodes[index];
        chainTip = {
          ...ancestor,
          children: [chainTip],
          _renderKey: ancestor.post.id,
        };
      }
      chainTip.__ldrFocusedRoot = true;
      chainTip._renderKey = `ldr-focus:${postNumber}:${Date.now()}`;

      let roots = [...(nestedController.rootNodes || [])];
      const rootIndex = roots.findIndex(
        (root) => nodePostNumber(root) === nodePostNumber(chainTip),
      );
      if (rootIndex === -1) {
        roots = insertRootNodeInOrder(roots, chainTip, currentSort());
      } else {
        roots[rootIndex] = mergeFocusedNode(roots[rootIndex], chainTip);
      }
      nestedController.rootNodes = roots;
      dedupeRootNodes(nestedController);

      const focusedRoot = nestedController.rootNodes.find(
        (root) => nodePostNumber(root) === nodePostNumber(chainTip),
      );
      if (!focusedRoot) throw new Error("focused root unavailable");
      const focusedPath = findNodePath(focusedRoot, postNumber) || [];
      nestedController.setFocusedPostNumber?.(postNumber, revealTwoLevelReply(nestedController, focusedPath));
      await scrollToFloorTarget(task);
    })()
      .catch((error) => {
        if (!isFocusTaskCurrent(task)) return;
        const terminal = contextErrorIsTerminal(error);
        if (terminal) clearFloorTarget(route.id, postNumber);
        else failedFloorTargetKey = key;
        showFloorTargetFailure(postNumber, key, !terminal);
      })
      .finally(() => {
        if (focusTask === task) focusTask = null;
      });
    return task.promise;
  }

  function presentTreeFailure() {
    resetTopicPreview();
    showFailure(TREE_FAILURE_MESSAGE);
    placeToolbar("native");
  }

  function failTreeActivation(route, topic) {
    routeInProgress = false;
    if (navigationState.preactivatedTopicId === route.id) {
      navigationState.preactivatedTopicId = null;
    }
    failedTopicId = route.id;
    clearActivationTimer();
    clearContextWait();
    resetNestedReadiness();
    setNestedLoadingState(document.querySelector(".nested-view"), false);
    invalidateFocusTask();
    try {
      topic?.set?.("is_nested_view", false);
    } catch {
      // The linear stream may already be intact when the model API disappears.
    }
    presentTreeFailure();
  }

  function armTreeActivationFailure(route, topic) {
    clearActivationTimer();
    failureTimer = window.setTimeout(() => {
      failureTimer = null;
      const currentRoute = parseTopicPath();
      const nestedVisible = Boolean(document.querySelector(".nested-view"));
      const { discourseUrl } = discourseContext();
      const nestedController = getNestedController(discourseUrl);
      const nestedTopicMatches =
        Number(modelValue(nestedController?.topic, "id")) === route.id;
      if (
        currentRoute?.id !== route.id ||
        preferredMode() !== "tree" ||
        (nestedVisible && nestedTopicMatches)
      ) {
        return;
      }
      failTreeActivation(route, topic);
    }, INITIALIZATION_TIMEOUT_MS);
  }

  function waitForDiscourseContext(route) {
    if (contextWaitTopicId !== route.id) {
      clearContextWait();
      contextWaitTopicId = route.id;
      contextWaitStartedAt = Date.now();
    }

    const elapsed = Date.now() - contextWaitStartedAt;
    if (elapsed >= INITIALIZATION_TIMEOUT_MS) {
      failTreeActivation(route, null);
      return;
    }
    if (contextRetryTimer) return;

    contextRetryTimer = window.setTimeout(
      () => {
        contextRetryTimer = null;
        scheduleReconcile();
      },
      Math.min(RETRY_DELAY_MS, INITIALIZATION_TIMEOUT_MS - elapsed),
    );
  }

  function activateTree(route, topic, discourseUrl) {
    routeInProgress = true;
    try {
      if (
        typeof topic?.set !== "function" ||
        typeof discourseUrl?.routeTo !== "function"
      ) {
        throw new Error("nested routing API unavailable");
      }
      captureTopicPreview(route);
      topic.set("is_nested_view", true);
      discourseUrl.routeTo(routeUrl("tree"));
    } catch {
      failTreeActivation(route, topic);
      return;
    }

    window.setTimeout(scheduleReconcile, RETRY_DELAY_MS);
    armTreeActivationFailure(route, topic);
  }

  function reconcile() {
    updateMutationObserverTarget();
    const context = discourseContext();
    installIdcFlareFallback();
    installTwoLevelReplies();
    installNestedPostCollapsePatch();
    installNestedRouteHooks(context.discourseUrl);
    const route = parseTopicPath();
    if (!route) {
      resetTopicPreview();
      resetNestedReadiness();
      setNestedLoadingState(document.querySelector(".nested-view"), false);
      document.getElementById(TOOLBAR_ID)?.remove();
      enhancedNestedView = null;
      if (focusTask) invalidateFocusTask();
      return;
    }

    injectStyles();
    rememberSort();
    const mode = preferredMode();
    const { discourseUrl, topic } = context;
    const nestedView = document.querySelector(".nested-view");
    const nestedController = getNestedController(discourseUrl);
    const nestedVisible = Boolean(nestedView);
    const streamVisible = Boolean(document.querySelector(".post-stream"));
    lastTopicId = route.id;

    if (!discourseUrl || !topic || Number(topic.id) !== route.id) {
      if (mode === "native") {
        routeInProgress = false;
        clearActivationTimer();
        clearContextWait();
        if (streamVisible) placeToolbar("native");
        return;
      }
      if (failedTopicId === route.id) {
        presentTreeFailure();
        return;
      }
      waitForDiscourseContext(route);
      return;
    }
    clearContextWait();

    if (topic.archetype && topic.archetype !== "regular") {
      routeInProgress = false;
      if (navigationState.preactivatedTopicId === route.id) {
        navigationState.preactivatedTopicId = null;
      }
      clearFloorTarget(route.id);
      resetTopicPreview();
      resetNestedReadiness();
      setNestedLoadingState(nestedView, false);
      document.getElementById(TOOLBAR_ID)?.remove();
      clearActivationTimer();
      if (focusTask) invalidateFocusTask();
      return;
    }

    if (
      navigationState.preactivatedTopicId === route.id &&
      !failureTimer
    ) {
      armTreeActivationFailure(route, topic);
    }

    if (normalizeRegularFloorUrl(route, discourseUrl)) return;

    if (mode === "tree") {
      if (nestedVisible) {
        placeStaticTimeline(nestedView, topic, nestedController?.opPost);
        placeToolbar("tree");
        const nestedReady = nestedViewIsReady(
          route,
          topic,
          nestedView,
          nestedController,
        );
        if (nestedReady) resetTopicPreview();
        else placeTopicPreview(route, nestedView);
        setNestedLoadingState(nestedView, !nestedReady);
        if (!nestedReady) return;

        routeInProgress = false;
        if (navigationState.preactivatedTopicId === route.id) {
          navigationState.preactivatedTopicId = null;
        }
        failedTopicId = null;
        clearActivationTimer();
        clearFailure();
        placeNewRepliesButton();
        if (enhancedNestedView !== nestedView) {
          enhancedNestedView = nestedView;
          enhanceLongCodeBlocks(nestedView);
        }
        enhanceNestedFloorNumbers(nestedView);
        dedupeRootNodes(nestedController);
        enhanceReplyTargets(nestedView, nestedController);
        focusPendingFloor(route, topic, discourseUrl);
        return;
      }

      if (failedTopicId === route.id) {
        routeInProgress = false;
        presentTreeFailure();
        return;
      }

      if (routeInProgress || !topicPreviewSourceIsReady(route)) return;
      activateTree(route, topic, discourseUrl);
      return;
    }

    resetNestedReadiness();
    resetTopicPreview();
    setNestedLoadingState(nestedView, false);
    enhancedNestedView = null;
    if (focusTask) invalidateFocusTask();
    if (streamVisible) {
      routeInProgress = false;
      clearActivationTimer();
      clearFailure();
      placeToolbar("native");
      return;
    }

    if (nestedVisible && !routeInProgress) {
      try {
        topic.set("is_nested_view", false);
        routeInProgress = true;
        discourseUrl.routeTo(routeUrl("native"));
        window.setTimeout(scheduleReconcile, RETRY_DELAY_MS);
      } catch {
        routeInProgress = false;
        location.reload();
      }
    }
  }

  function handleMutations(mutations) {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE) continue;
        enhanceLongCodeBlocks(node);
        enhanceNestedFloorNumbers(node);
      }
    }
    scheduleReconcile();
  }

  function updateMutationObserverTarget() {
    if (!mutationObserver) return;
    const target =
      document.querySelector("#main-outlet") ||
      document.body ||
      document.documentElement ||
      document;
    if (target === mutationObserverRoot) return;
    mutationObserver.disconnect();
    mutationObserver.observe(target, { childList: true, subtree: true });
    mutationObserverRoot = target;
  }

  function scheduleReconcile() {
    if (scheduled) return;
    scheduled = true;
    const run = () => {
      scheduled = false;
      if (location.href !== lastLocation) {
        lastLocation = location.href;
        floorNormalizationKey = null;
        const route = parseTopicPath();
        const preactivated =
          route?.id === navigationState.preactivatedTopicId;
        if (route?.id !== lastTopicId) {
          resetTopicPreview();
          resetNestedReadiness();
          setNestedLoadingState(document.querySelector(".nested-view"), false);
          failedFloorTargetKey = null;
          clearFloorTargetFailure();
          document.getElementById(TOOLBAR_ID)?.remove();
          routeInProgress = preactivated;
          failedTopicId = null;
          enhancedNestedView = null;
          if (!preactivated) {
            navigationState.preactivatedTopicId = null;
            clearActivationTimer();
          }
          clearContextWait();
          if (focusTask) invalidateFocusTask();
        }
      }
      const route = parseTopicPath();
      captureFloorTarget(route);
      reconcile();
    };
    if (typeof window.requestAnimationFrame === "function") {
      window.requestAnimationFrame(run);
    } else {
      window.setTimeout(run, 0);
    }
  }

  captureFloorTarget();

  document.addEventListener("click", handleTopicNavigation, true);
  mutationObserver = new MutationObserver(handleMutations);
  updateMutationObserverTarget();
  window.addEventListener("popstate", scheduleReconcile);
  document.addEventListener("discourse:navigation-complete", scheduleReconcile);
  scheduleReconcile();
})();
