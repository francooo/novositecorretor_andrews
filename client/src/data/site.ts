export type SiteInfo = {
  whatsapp: string;
  email: string;
  instagram: string;
  creci: string;
  city: string;
  domain: string;
  about: string[];
  institutionalPhotosApproved: boolean;
};

/**
 * Dados oficiais do corretor. Campo vazio não aparece no site.
 * Obrigatórios para publicar: whatsapp, creci, city, domain e a confirmação das fotos.
 */
export const site: SiteInfo = {
  /** Com DDD, por exemplo "(11) 98888-7777". */
  whatsapp: "(51) 98122-0279",
  email: "",
  /** Só o nome do perfil, sem @. */
  instagram: "",
  /** Como deve aparecer, por exemplo "CRECI-SP 000000-F". */
  creci: "",
  /** Cidade ou região de atuação. */
  city: "",
  /** Endereço final do site, por exemplo "https://www.exemplo.com.br". */
  domain: "",
  /** História e experiência reais, um item por parágrafo. Vazio usa o texto padrão. */
  about: [],
  /** Mude para true quando houver direito de uso das fotos da capa e da página Sobre. */
  institutionalPhotosApproved: false,
};

/** Fotos institucionais: nomes dos arquivos da pasta "fotos", sem extensão. */
export const institutionalPhotos = {
  hero: "residencia-contemporanea",
  home: "casa-patio",
  about: "casa-arquitetura",
};
