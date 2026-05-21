from app import app, db, migrate
from model import Authentification, Administrateur, StrategieDEchantillonnage,StrategieDeMdp,Couche
from werkzeug.security import generate_password_hash

with app.app_context():

    ##création de l'admin initial
    # Création authentification admin
    initial_auth = Authentification(
        'MZBY3690',
        generate_password_hash("Admin/2023")
    )
    db.session.add(initial_auth)
    db.session.commit()
    # Création administrateur initial
    initial_admin = Administrateur(id_login=initial_auth.id_login,nom="Administrateur",prenom="Racine",telephone="0707070707",email="admin@accesscheck.com")
    db.session.add(initial_admin)
    db.session.commit()

    print("Administrateur initial créé avec succès !")

    #création de stratégie de MDP et d'échantilonnage initial
    smdp=StrategieDeMdp(idadmin=1,libele="strategie MDP 1",length=8,complexite='alphanumérique',lifetime=90,histo_mdp=3,nb_tentative=3)
    sechan=StrategieDEchantillonnage(idadmin=1,libele="strategie echantillonage 1",plages={"plage 1":[None,19,4],"plage 2":[20,49,6],"plage 3":[50,99,10],"plage 4":[100,199,20],"plage 5":[200,None,4]})
    db.session.add(smdp)
    db.session.add(sechan)
    db.session.commit()
    print("Stratégie de MDP et d'échantilonnage initiaux ont créées avec succès !")

    #création des couches initiales
    couche1=Couche('APP')
    couche2=Couche('BD')
    couche3=Couche('OS')
    db.session.add_all([couche1,couche2,couche3])
    db.session.commit()
    print("Couches initiales ont créées avec succès !")

  
