from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy import DateTime
from datetime import datetime, timedelta
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate 
from flask_login import UserMixin

db = SQLAlchemy()
migrate = Migrate()


# class User(db.Model):
#     __tablename__='user'
#     id=db.Column(db.Integer,primary_key=True)
#     username=db.Column(db.String(50),unique=True)
#     email=db.Column(db.String(120),unique=True)

#     def __init__(self,username,email):
#         self.username=username
#         self.email=email
#     def __repr__(self):
#         return '<User %r>' % self.username

class Authentification(UserMixin,db.Model):
    __tablename__='authentification'
    id_login=db.Column(db.Integer,primary_key=True)
    login=db.Column(db.String,unique=True,nullable=False)
    password=db.Column(db.String,nullable=False)
    status=db.Column(db.Boolean,nullable=False)
    active_session = db.Column(db.Boolean, default=False, nullable=True)
    administrateur = db.relationship('Administrateur', backref='authentification')
    utilisateur = db.relationship('Utilisateur', backref='authentification')
    def __init__(self,login,password,status=False,active_session=False):
        self.login=login
        self.password=password
        self.status=status
        self.active_session=active_session
    
    def is_active(self):
        return not self.active_session

    def get_id(self):
        return str(self.id_login)

    def is_authenticated(self):
        # Implémentez ici la logique pour vérifier l'authentification de l'utilisateur
        return True

    def is_anonymous(self):
        return False
class Administrateur(db.Model):
    __tablename__='administrateur'
    idadmin=db.Column(db.Integer,primary_key=True)
    id_login=db.Column(db.Integer,db.ForeignKey('authentification.id_login'),nullable=False)
    nom=db.Column(db.String,nullable=False)
    prenom=db.Column(db.String,nullable=False)
    telephone=db.Column(db.String,nullable=True)
    email=db.Column(db.String,nullable=False)
    utilisateur = db.relationship('Utilisateur', backref='administrateur')
    stragemdp=db.relationship('StrategieDeMdp', backref='administrateur')
    stragechan=db.relationship('StrategieDEchantillonnage', backref='administrateur')
    def __init__(self,id_login,nom,prenom,telephone,email):
        self.id_login=id_login
        self.nom=nom
        self.prenom=prenom
        self.telephone=telephone
        self.email=email

    

class Utilisateur(db.Model):
    __tablename__='utilisateur'
    iduser=db.Column(db.Integer,primary_key=True)
    id_login=db.Column(db.Integer,db.ForeignKey('authentification.id_login',ondelete='CASCADE'),nullable=False)
    idadmin=db.Column(db.Integer,db.ForeignKey('administrateur.idadmin'),nullable=False)
    nom=db.Column(db.String,nullable=False)
    nom=db.Column(db.String,nullable=False)
    prenom=db.Column(db.String,nullable=False)
    telephone=db.Column(db.String,nullable=True)
    departement=db.Column(db.String,nullable=True)
    email=db.Column(db.String,nullable=False)
    role=db.Column(db.String,nullable=False)
    psr=db.relationship('PSR', backref='utilisateur')
    controle=db.relationship('Controle', backref='utilisateur')
    def __init__(self,id_login,idadmin,nom,prenom,telephone,departement,email,role):
        self.id_login=id_login
        self.idadmin=idadmin
        self.nom=nom
        self.prenom=prenom
        self.departement=departement
        self.telephone=telephone
        self.email=email
        self.role=role

class StrategieDeMdp(db.Model):
    __tablename__='strategiedemdp'
    idsmdp=db.Column(db.Integer,primary_key=True)
    idadmin=db.Column(db.Integer,db.ForeignKey('administrateur.idadmin'),nullable=False)
    libele=db.Column(db.String,nullable=True)
    length=db.Column(db.Integer,nullable=False)
    complexite=db.Column(db.String,nullable=False)
    lifetime=db.Column(db.Integer,nullable=False)
    histo_mdp=db.Column(db.Integer,nullable=False)
    nb_tentative=db.Column(db.Integer,nullable=False)
    expirable=db.Column(db.Boolean,nullable=False)
    controle=db.relationship('Controle', backref='strategiedemdp')
    def __init__(self,idadmin,libele,length,complexite,lifetime,histo_mdp,nb_tentative,expirable=False):
        self.idadmin=idadmin
        self.libele=libele
        self.length=length
        self.complexite=complexite
        self.lifetime=lifetime
        self.histo_mdp=histo_mdp
        self.nb_tentative=nb_tentative
        self.expirable=expirable
    
class StrategieDEchantillonnage(db.Model):
    __tablename__='strategiedechantillonnage'
    idsechan=db.Column(db.Integer,primary_key=True)
    idadmin=db.Column(db.Integer,db.ForeignKey('administrateur.idadmin'),nullable=False)
    libele=db.Column(db.String,nullable=True)
    plages=db.Column(JSONB)
    controle=db.relationship('Controle', backref='strategiedechantillonnage')
    def __init__(self,idadmin,libele,plages):
        self.idadmin=idadmin
        self.libele=libele
        self.plages=plages

class Couche(db.Model):
    __tablename__='couche'
    idcouche=db.Column(db.Integer,primary_key=True)
    libele=db.Column(db.String,nullable=False)
    controle=db.relationship('Controle', backref='couche')
    def __init__(self,libele):
        self.libele=libele

class Controle(db.Model):
    __tablename__='controle'
    idcontrole=db.Column(db.Integer,primary_key=True)
    idcouche=db.Column(db.Integer,db.ForeignKey('couche.idcouche'),nullable=False)
    idsmdp=db.Column(db.Integer,db.ForeignKey('strategiedemdp.idsmdp'),nullable=True)
    idsechan=db.Column(db.Integer,db.ForeignKey('strategiedechantillonnage.idsechan'),nullable=True)
    type=db.Column(db.String,nullable=False)
    filename=db.Column(db.String,nullable=False)
    nb_population=db.Column(db.Integer,nullable=True)
    population_found=db.Column(db.ARRAY(JSONB))
    echan_found=db.Column(db.ARRAY(JSONB))
    date_realisation=db.Column(DateTime,nullable=False)
    validation=db.Column(db.Boolean,nullable=False)
    date_validation=db.Column(DateTime,nullable=True)
    id_resp=db.Column(db.Integer,db.ForeignKey('utilisateur.iduser'),nullable=True)
    commentaire=db.Column(db.String,nullable=True)
    controle1=db.relationship('PSR', backref='controle')
    controle2=db.relationship('Historique', backref='controle')
    def __init__(self,idcouche,idsmdp,idsechan,type,filename,nb_population,population_found,echan_found,id_resp,commentaire,date_validation,validation=False,date_realisation=datetime.now()):
        self.idcouche=idcouche
        self.idsmdp=idsmdp
        self.idsechan=idsechan
        self.type=type
        self.filename=filename
        self.nb_population=nb_population
        self.population_found=population_found
        self.echan_found=echan_found
        self.validation=validation
        self.date_validation=date_validation
        self.date_realisation=date_realisation
        self.id_resp=id_resp
        self.commentaire=commentaire

class PSR(db.Model):
    __tablename__='psr'
    iduser=db.Column(db.Integer,db.ForeignKey('utilisateur.iduser'),primary_key=True,nullable=False)
    idcontrole=db.Column(db.Integer,db.ForeignKey('controle.idcontrole'),primary_key=True,nullable=False)
    date_debut=db.Column(DateTime, nullable=False)
    date_fin=db.Column(DateTime, nullable=False)
    
    def __init__(self,iduser,idcontrole,date_debut,date_fin):
        self.iduser=iduser
        self.idcontrole=idcontrole
        self.date_debut=date_debut
        self.date_fin=date_fin
class Historique(db.Model):
    __tablename__='historique'
    idhisto=db.Column(db.Integer,primary_key=True)
    idcontrole=db.Column(db.Integer,db.ForeignKey('controle.idcontrole'),nullable=False)
    lifetime=db.Column(DateTime,nullable=False,)
    def __init__(self,idcontrole,lifetime=datetime.now()+timedelta(days=14)):
        self.idcontrole=idcontrole
        self.lifetime=lifetime



