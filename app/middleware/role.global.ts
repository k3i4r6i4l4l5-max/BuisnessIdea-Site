export default defineNuxtRouteMiddleware((to) => {
  if (/^\/(workspace|cabinet)/.test(to.path))
    useAgency().db.staff = to.path.startsWith("/workspace");
});
