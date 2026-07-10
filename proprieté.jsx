/* 
text-xs → très petite taille de texte
font-bold → texte en gras
px-2 → padding horizontal (gauche + droite) de 8px
py-0.5 → padding vertical (haut + bas) de 2px
rounded → coins légèrement arrondis
${style.badge} → on injecte dynamiquement les classes
 de couleur depuis PRIORITIES
flex → les boutons s'alignent horizontalement
items-center → centrés verticalement
gap-1 → petit espace de 4px entre chaque bouton
variant="ghost" → bouton sans fond ni bordure (transparent)
size="icon" → taille carrée optimisée pour une icône
onClick={onStar} → on appelle la fonction onStar reçue en prop au clic
text-muted-foreground → gris par défaut
hover:text-yellow-400 → jaune au survol
size={18} → taille de l'icône en pixels
Si starred est true → fill-yellow-400 remplit l'étoile en jaune et text-yellow-400 colore le contour
Si starred est false → pas de classe, l'étoile reste grise
bg-[#2a2a2a] → fond gris très foncé (valeur custom Tailwind avec les crochets [])
border border-[#3a3a3a] → bordure grise foncée tout autour
border-l-4 → bordure gauche d'épaisseur 4px
${priorityStyle?.border} → couleur de la bordure gauche selon la priorité. Le ?. est l'optional chaining — évite une erreur si priorityStyle est undefined
rounded-lg → coins bien arrondis
p-5 → padding de 20px tout autour
flex flex-col → les enfants s'empilent verticalement
gap-3 → espace de 12px entre chaque section
flex flex-row → les enfants s'alignent horizontalement
items-center → centrés verticalement
justify-between → pousse le titre à gauche et les actions à droite
w-full → occupe toute la largeur de la carte
flex-1 → prend tout l'espace disponible
min-w-0 → permet au texte de se tronquer si trop long (nécessaire avec truncate)
truncate → coupe le texte avec ... si trop long
line-through → texte barré si la tâche est complétée
text-muted-foreground → gris si complétée
absolute → positionnée par rapport au parent relative
left-3 → 12px depuis la gauche
top-1/2 → 50% depuis le haut
-translate-y-1/2 → remonte de 50% de sa propre hauteur → centrage vertical parfait

*/