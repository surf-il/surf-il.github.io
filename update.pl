use utf8; use strict; use open qw(:std :utf8);
my($app,$dl)=@ARGV; utf8::decode($app);
my %C=('צפונית','N','צפון מזרחית','NE','מזרחית','E','דרום מזרחית','SE','דרומית','S','דרום מערבית','SW','מערבית','W','צפון מערבית','NW','צפוני','N','צפון מזרחי','NE','מזרחי','E','דרום מזרחי','SE','דרומי','S','דרום מערבי','SW','מערבי','W','צפון מערבי','NW');
sub tx{my$x=shift;$x=~s/<!--.*?-->//gs;$x=~s/<script.*?<\/script>//gs;$x=~s/<[^>]*>/ /gs;$x=~s/(?:\s|&nbsp;)+/ /g;$x=~s/^ | $//g;$x}
my $slurp=sub{open my$f,'<:utf8',$_[0] or die "$_[0] $!";local$/;<$f>};
my $h=$slurp->($app);
for my $p(['תל אביב','tel-aviv'],['בת ים','bat-yam'],['הרצליה','herzliya-marina'],['חיפה','haifa-peak']){
 my $x=$slurp->("$dl/$p->[1].html");$x=~s/<!--.*?-->//gs;my $b=tx($x);
 my @dates=$b=~m{(\d\d/\d\d)/\d{4} שתף}g; my @fl;
 while($b=~/תחזית גלים ומצב הים (?:היום|ביום \S+) -(.{0,420}?)זריחה/g){my$s=$1;my@f=$s=~/דגל (\p{L}+)/g;
  if($s=~/צבע הדגל בחוף: (\S+?)\./){push@fl,$1}elsif(@f==2||@f==3){push@f,$f[1] if @f==2;push@fl,($f[0] eq $f[1]&&$f[1] eq $f[2])?$f[0]:join('→',@f)}else{die "flag: $s"}}
 my @days;while($x=~/<table class="chart".*?<\/table>/gs){my$t=$&;my@r;
  while($t=~/<tr\s+class="chart_tr.*?<\/tr>/gs){my@c=map{tx($_)}($&=~/<td.*?<\/td>/gs);my($lo,$hi)=$c[2]=~/(\d+) - (\d+)/?($1,$2):$c[2]=~/פלטה/?(0,10):die "wave $c[2]";
   my($w)=$c[4]=~/(\d+)/;my($s)=$c[6]=~/([\d.]+)/;my($pr)=$c[7]=~/([\d.]+)/;die "dir $c[5]|$c[8]" unless $C{$c[5]}&&$C{$c[8]};
   push@r,'['.join(',',$c[0]+0,$lo,$hi,$w,"'$C{$c[5]}'",$s+0,$pr+0,"'$C{$c[8]}'").']'}
  push@days,\@r if @r==8}
 die "count ".@days.@dates.@fl unless @days==7&&@dates==7&&@fl==7;
 my $d=join(",\n",map{"['$dates[$_]','$fl[$_]',[".join(',',@{$days[$_]})."]]"}0..6);
 $b=~/גלים עכשיו (?:(\d+) - (\d+)|פלטה) .*? רוח (\d+) קמ״ש (.+?) סוואל ([\d.]+) שניות .*? מים ([\d.]+)° .*? אוויר ([\d.]+)° .*? דגל בחוף דגל (\S+) .*? אור (\d\d:\d\d) - (\d\d:\d\d)/ or die 'now';
 my $dir=$C{$4} or die "now dir";my $wv=defined $1?"$1-$2":"0";my $n="{w:'$wv',wind:$3,wd:'$dir',p:$5,water:$6,air:$7,flag:'$8',rise:'$9',set:'$10'}";
 $h=~s/('$p->[0]':\{now:)\{.*?\}(,gs:'$p->[1]',days:\[).*?\]\]\]\],\ncams:/$1$n$2\n$d],\ncams:/s or die 'sub'; print "$p->[0] $n | @fl\n"}
my @t=localtime((stat "$dl/haifa-peak.html")[9]);
$h=~s/const META=.*?;/sprintf"const META={base:[%d,%d,%d],stamp:'%02d\/%02d %02d:%02d'};",$t[5]+1900,$t[4]+1,$t[3],$t[3],$t[4]+1,$t[2],$t[1]/e;
open my$o,'>:utf8',$app or die;print$o $h;
