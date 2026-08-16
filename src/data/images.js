/**
 * Verified Unsplash photos (each URL tested for 200 response).
 */
function unsplash(photoId, width = 800, height) {
  const base = `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;
  return height ? `${base}&h=${height}` : base;
}

export const images = {
  heroFamilySolar: unsplash("1600585154526-990dced4db0d", 1400, 900),

  heroSolarHome: unsplash("1509391366360-2e959784a276", 1400, 800),
  stepQuote: unsplash("1454165804606-c3d57bc86b40", 800, 1000),
  stepTablet: unsplash("1551650975-87deedd944c3", 800, 1000),
  stepLaptop: unsplash("1581092160562-40aa08e78837", 800, 1000),
  catchHome: unsplash("1600210492486-724fe5c67fb0", 900, 1100),

  sustainabilityAct: unsplash("1600607687644-c7171b42498f", 600, 900),
  sustainabilityElectrify: unsplash("1560518883-ce09059eeffa", 700, 500),
  sustainabilityFamilyPanels: unsplash("1558618666-fcd25c85cd64", 700, 400),
  sustainabilityModernHome: unsplash("1600596542815-ffad4c1539a9", 600, 500),
  sustainabilityHesl: unsplash("1497435334941-8c899ee9e8e9", 700, 500),

  testimonialFamily: unsplash("1758687126877-b37052a20a4d", 1000, 800),

  impactSolarVisual: unsplash("1509391366360-2e959784a276", 800, 520),

  login: {
    loginSolarInstall: unsplash("1558618666-fcd25c85cd64", 500, 600),
    loginTechnician: unsplash("1581092160562-40aa08e78837", 500, 550),
    loginSolarAerial: unsplash("1509391366360-2e959784a276", 500, 450),
    loginTeam: unsplash("1521791136064-7986c2920216", 500, 650),
    loginRooftop: unsplash("1497435334941-8c899ee9e8e9", 500, 400),
    loginHomeEnergy: unsplash("1600607687644-c7171b42498f", 500, 550),
  },
};
